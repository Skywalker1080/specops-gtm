"""Validate a v3.1 run and merge a scored batch into its city's Excel workbook."""
import argparse
import fcntl
import json
import os
import re
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlsplit
from zipfile import BadZipFile
from xml.etree.ElementTree import ParseError

from openpyxl import load_workbook
from openpyxl.comments import Comment
from openpyxl.utils import get_column_letter
from openpyxl.utils.exceptions import InvalidFileException

TEMPLATES = Path(__file__).resolve().parents[1] / "assets" / "templates"
DDS = {"Machine shop and CNC", "Electronics and PCB repair shop", "Metal fabrication shop",
       "Auto garage", "Mobile and laptop repair shop", "Tailoring shop", "Café and restaurant",
       "Salon", "Wet lab", "Hospital"}
CHECKS = ["Pin score", "Phone score", "Website score", "Email score", "Site fit score", "Photo score"]


class WorkbookIssue(ValueError):
    def __init__(self, path, fix, *, sheet=None, cell=None, field=None, actual=None):
        super().__init__(fix)
        self.details = dict(workbook=str(Path(path).resolve()), sheet=sheet, cell=cell,
                            field=field, actual=actual, correction=fix)


def open_book(path):
    try:
        return load_workbook(path)
    except (OSError, BadZipFile, InvalidFileException, KeyError, ValueError, ParseError) as exc:
        raise WorkbookIssue(path, "Check the path and supply a readable Excel .xlsx workbook.",
                            actual=str(exc)) from exc


def read(path, kind):
    template = open_book(TEMPLATES / f"{kind}.xlsx")
    headers = [cell.value for cell in template.active[1]]
    names = template.sheetnames
    template.close()
    book = open_book(path)
    if book.sheetnames != names:
        raise WorkbookIssue(path, f"Use exactly one worksheet named {names[0]!r}.", actual=book.sheetnames)
    actual = [c.value for c in book.active[1]]
    for i in range(max(len(headers), len(actual))):
        expected = headers[i] if i < len(headers) else None
        found = actual[i] if i < len(actual) else None
        if expected != found or i >= len(headers):
            fix = f"Restore template header {expected!r} in this position." if expected else "Remove the extra column."
            raise WorkbookIssue(path, fix, sheet=names[0], cell=f"{get_column_letter(i+1)}1",
                                field=expected, actual=found)
    rows = []
    for cells in book.active.iter_rows(min_row=2):
        if all(cell.value is None for cell in cells):
            continue
        for cell in cells:
            if cell.data_type in {"e", "f"}:
                raise WorkbookIssue(path, "Replace the formula or Excel error with the recorded value.",
                                    sheet=names[0], cell=cell.coordinate, field=headers[cell.column-1], actual=cell.value)
        rows.append((cells[0].row, dict(zip(headers, (cell.value for cell in cells)))))
    return book, rows


def require(condition, message):
    if not condition:
        raise ValueError(message)


def row_check(path, book, n, row):
    def check(ok, field, fix):
        if not ok:
            column = list(row).index(field) + 1
            raise WorkbookIssue(path, fix, sheet=book.active.title,
                                cell=book.active.cell(n,column).coordinate, field=field, actual=row[field])
    return check


def present(value):
    return value is not None and bool(str(value).strip())


def url(value):
    try:
        parts = urlsplit(str(value))
        host = parts.hostname
    except ValueError:
        return False
    return parts.scheme in {"https", "http"} and bool(host) and not re.search(r"\s", str(value))


def sources(run):
    book, rows = read(run / "sources.xlsx", "sources")
    ids = {}
    for n, row in rows:
        check = row_check(run / "sources.xlsx", book, n, row)
        sid = row["Source ID"]
        check(present(sid), "Source ID", "Enter the ID for this source.")
        check(present(row["Source name"]), "Source name", "Enter the source name.")
        check(sid not in ids, "Source ID", f"Reconcile duplicate ID with row {ids.get(sid)}.")
        check(present(row["Search query"]) or row["Source URL"], "Search query", "Provide a search query or a Source URL.")
        check(not row["Source URL"] or url(row["Source URL"]), "Source URL", "Enter a valid http(s) source URL.")
        ids[sid] = n
    if not ids:
        raise WorkbookIssue(run / "sources.xlsx", "Add at least one source row.", sheet=book.active.title, cell="A2")
    book.close()
    return ids


def tam(run, filename="tam.xlsx"):
    ids = sources(run)
    book, rows = read(run / filename, "tam")
    for n, row in rows:
        check = row_check(run / filename, book, n, row)
        check(row["Source ID"] in ids, "Source ID", "Use an ID from this run’s sources.xlsx, or register the missing source there first.")
        check(present(row["Business name"]), "Business name", "Enter the business name from the source listing.")
        for key in ("Listing URL", "Google Maps link", "Website"):
            if row[key] and not url(row[key]):
                print(f"WARNING {run / filename} {book.active.title}!{book.active.cell(n,list(row).index(key)+1).coordinate} ({key}): review the raw URL against its source before verification.", file=sys.stderr)
    book.close()


def cleaned_tam(run):
    tam(run, "cleaned-tam.xlsx")


def validate_lead(row, check):
    check(present(row["Business name"]), 'Business name', 'Enter the business name.')
    check(row["Run ID"] == "v3.1", 'Run ID', 'Use v3.1.')
    if row["Timestamp"] is not None:
        try:
            stamp = datetime.fromisoformat(str(row["Timestamp"]))
        except ValueError:
            check(False, "Timestamp", "Enter an ISO 8601 timestamp including timezone, e.g. 2026-01-01T10:00:00+05:30.")
        check(stamp.utcoffset() is not None and stamp <= datetime.now(timezone.utc),
                'Timestamp', 'Use the first-added ISO timestamp with a timezone offset, no later than now.')
    factory = row["Lead category"] == "Factory"
    check(factory or row["Lead category"] in {"DDS / " + c for c in DDS}, 'Lead category', 'Use Factory or an approved DDS / category label from excel-workflow.md.')
    for field in ("Google pin", "Website"):
        check(not row[field] or url(row[field]), field, "Enter a valid http(s) URL or leave blank.")
    if row["Google pin"]:
        parts = urlsplit(row["Google pin"])
        host = parts.hostname.lower()
        check("/maps/search" not in parts.path or "query_place_id=" in parts.query,
                'Google pin', 'Supply the verified branch listing URL or leave the pin blank.')
        check(host in {"maps.app.goo.gl", "maps.google.com", "maps.google.co.in"}
                or (host in {"google.com","www.google.com","google.co.in","www.google.co.in","goo.gl"}
                    and parts.path.startswith("/maps")), 'Google pin', 'Use the matched Google Maps listing URL.')
    if row["Email"]:
        check(re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", str(row["Email"])), 'Email', 'Enter one verified business email or leave blank.')
    if row["Phone"]:
        phone = str(row["Phone"])
        check(re.fullmatch(r"[+\d() .-]+", phone) and 7 <= len(re.sub(r"\D","",phone)) <= 15, 'Phone', 'Enter one verified phone with 7–15 digits or leave blank.')
    enrichment = [row["Named contact score"], row["Plant hiring score"]]
    scores = [row[key] for key in CHECKS]
    if all(v is None for v in scores):
        for field in ("Named contact score","Plant hiring score","Band","Total score","Named contacts"):
            check(row[field] is None, field, "Leave this field blank for an unscored site.")
        return
    weights = [15 if factory else 20, 15 if factory else 20, 3, 2, 35, 20]
    for key, score, weight in zip(CHECKS, scores, weights):
        check(type(score) is int and score in (0,weight), key, f"{key} must be 0 or {weight}")
    for score, field in zip(scores, ["Google pin","Phone","Website","Email"]):
        check(bool(score) == present(row[field]), field, f"Reconcile {field} with its component score using verified evidence.")
    total = sum(scores)
    green, yellow = (85,65) if factory else (95,75)
    band = "Green" if total >= green else "Yellow" if total >= yellow else "Red"
    check(row["Band"] == band, "Band", f"Set Band to {band} from the qualification score {total} before enrichment.")
    if factory and band == "Green":
        for field, maximum in (("Named contact score",8),("Plant hiring score",2)):
            value = row[field]
            check(value is None or type(value) is int and value in (0,maximum), field, f"Use blank, 0 or {maximum} based on the enrichment evidence.")
        check(bool(enrichment[0]) == present(row["Named contacts"]), 'Named contacts', 'Reconcile the named contact with the awarded contact points.')
    else:
        for field in ("Named contact score","Plant hiring score","Named contacts"):
            check(row[field] is None, field, "Leave this field blank. Only Green factories receive enrichment.")
    check(type(row["Total score"]) is int and row["Total score"] == total + sum(v or 0 for v in enrichment),
            "Total score", f"Set Total score to {total + sum(v or 0 for v in enrichment)} from the verified components.")


def leads(path):
    book, rows = read(path,"final-leads")
    index = {}
    for n,row in rows:
        check = row_check(path, book, n, row)
        validate_lead(row, check)
        note = book.active.cell(n,3).comment
        check(note and re.fullmatch(r"site_id: [^\s]+",note.text), 'Business name', 'Attach the reconciled site ID as a cell note: site_id: <id>.')
        if row["Timestamp"] is None:
            legacy = book.active.cell(n,1).comment
            check(legacy and legacy.text == "Legacy date unknown", 'Timestamp', 'Enter the original timestamp or document a genuinely unknown legacy date in the required note.')
        site = note.text.split(" ",1)[1]
        check(site not in index, "Business name", f"Reconcile duplicate site_id {site} with row {index.get(site, (None,))[0]} before merging.")
        index[site] = (n,row)
    return book,index


def merge(run, batch):
    tam(run)
    dest = run.parent / "final-leads.xlsx"
    require(batch.resolve() != dest.resolve(), "supply this run's batch, not the city workbook")
    incoming, updates = leads(batch)
    with (run.parent / ".final-leads.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        book, old = leads(dest if dest.exists() else TEMPLATES / dest.name)
        known = dict(old)
        for site, (_,row) in updates.items():
            prior = old.get(site)
            if prior:
                n,previous = prior
                row["Timestamp"] = previous["Timestamp"] if previous["Timestamp"] is not None else row["Timestamp"]
            else:
                n = book.active.max_row + 1
            for col,value in enumerate(row.values(),1):
                book.active.cell(n,col).value = value
            book.active.cell(n,3).comment = Comment("site_id: "+site,"GTM")
            book.active.cell(n,1).comment = Comment("Legacy date unknown","GTM") if row["Timestamp"] is None else None
            known[site] = (n,row)
        with tempfile.NamedTemporaryFile(dir=dest.parent,suffix=".xlsx",delete=False) as tmp:
            temp = Path(tmp.name)
        try:
            book.save(temp)
            verified,actual = leads(temp)
            require(actual == known,"reopened workbook differs from expected sites or values")
            verified.close()
            os.replace(temp,dest)
        finally:
            temp.unlink(missing_ok=True)
        print(f"{dest}: {len(updates.keys()-old.keys())} added, {len(updates.keys()&old.keys())} refreshed, {len(known)} total")
        book.close()
    incoming.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("stage",choices=["sources","tam","cleaned-tam","final","merge"])
    parser.add_argument("path",type=Path,help="city run directory, or workbook for final")
    parser.add_argument("--batch",type=Path,help="complete current rows for reconciled sites in this run")
    args=parser.parse_args()
    if args.stage=="merge" and not args.batch:
        parser.error("merge requires --batch")
    try:
        if args.stage=="merge":
            merge(args.path,args.batch)
        elif args.stage=="final":
            leads(args.path)[0].close()
        else:
            {"sources":sources,"tam":tam,"cleaned-tam":cleaned_tam}[args.stage](args.path)
    except (ValueError,OSError,BadZipFile) as exc:
        details = exc.details if isinstance(exc, WorkbookIssue) else {
            "workbook": str(getattr(exc, "filename", None) or args.path), "correction": str(exc)}
        report = {"status":"FAIL", "stage":args.stage, **details}
        parser.exit(1, json.dumps(report, ensure_ascii=False, default=str) + "\n")
    print(f"PASS: {args.stage}")


if __name__=="__main__":
    main()
