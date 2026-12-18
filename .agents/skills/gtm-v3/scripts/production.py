"""Read-only, all-or-nothing preflight for the exact approved production manifest."""
import argparse
import hashlib
import json
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from workbooks import WorkbookIssue, leads

MIN_SCORE = 60


def value(row, *keys):
    found = [row[k] for k in keys if k in row]
    if not found or any(v != found[0] for v in found):
        raise ValueError(f"Supply one consistent value for {' / '.join(keys)}.")
    return found[0]


def maps_params(url, path):
    parsed = urlsplit(url)
    if (parsed.scheme != "https" or parsed.netloc not in
            {"www.google.com", "google.com", "www.google.co.in", "google.co.in", "maps.google.com"}
            or parsed.path.rstrip("/") != path):
        raise ValueError(f"Use the verified HTTPS Google {path} URL from the release preview.")
    return parse_qs(parsed.query)


def validate_row(row, index, ids, pins):
    prod_id = value(row, "id")
    site = row.get("site_id", prod_id)
    if not isinstance(prod_id, str) or not prod_id.strip() or not isinstance(site, str) or site not in index:
        raise ValueError("Match the release id (or site_id) to a stable site ID in the saved city workbook.")
    if prod_id in ids or site in ids.values():
        raise ValueError("Reconcile repeated production or workbook site ID.")
    _, lead = index[site]
    score = value(row, "score", "Score")
    if type(score) not in (int,str) or str(score) != str(lead["Total score"]) or lead["Total score"] is None:
        raise ValueError(f"Release score {score!r} must equal verified workbook Total score {lead['Total score']!r}.")
    if lead["Total score"] < MIN_SCORE:
        raise ValueError(f"Total score {score} is below the production minimum of 60. Hold this site.")
    place = value(row, "place_id", "Place ID")
    if not isinstance(place,str) or not place.strip() or place in pins:
        raise ValueError("Supply one matched Place ID per distinct site; resolve missing or repeated IDs.")
    pin = value(row, "maps_source", "Maps", "google_pin")
    if not isinstance(pin,str) or not pin or pin != lead["Google pin"] or not lead["Pin score"]:
        raise ValueError("Reconcile the release pin with the verified Google pin and Pin score in the workbook.")
    # Link builder uses name + address and the same Place ID on both URLs.
    params = maps_params(pin, "/maps/search")
    if params.get("query_place_id") != [place] or not params.get("query"):
        raise ValueError("Use a branch search link containing the matched query_place_id and query.")
    directions = value(row,"directions")
    if not isinstance(directions,str):
        raise ValueError("Supply the tested Google Maps directions URL.")
    dest = maps_params(directions, "/maps/dir")
    if dest.get("destination_place_id") != [place] or not dest.get("destination"):
        raise ValueError("Directions must resolve to the same destination_place_id as the listing.")
    if row.get("directions_verified") is not True:
        raise ValueError("Open the directions link, confirm this branch name and full address, then record directions_verified=true.")
    if "lat" in row or "lon" in row:
        lat, lon = row.get("lat"), row.get("lon")
        if (type(lat) not in (int,float) or type(lon) not in (int,float)
                or not -90 <= lat <= 90 or not -180 <= lon <= 180 or (lat,lon)==(0,0)):
            raise ValueError("Correct the release coordinates using the verified branch pin.")
    ids[prod_id] = site
    pins.add(place)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workbook",type=Path)
    parser.add_argument("manifest",type=Path)
    args = parser.parse_args()
    report = dict(stage="production", workbook=str(args.workbook.resolve()), manifest=str(args.manifest.resolve()))
    try:
        book,index = leads(args.workbook)
        book.close()
        raw = args.manifest.read_bytes()
        rows = json.loads(raw)
        if not isinstance(rows,list) or not rows:
            raise ValueError("Supply the nonempty JSON array of approved release rows.")
        errors,ids,pins = [],{},set()
        for n,row in enumerate(rows,1):
            try:
                if not isinstance(row,dict):
                    raise ValueError("Supply a JSON object for this release row.")
                validate_row(row,index,ids,pins)
            except ValueError as exc:
                errors.append(dict(row=n,id=row.get("id") if isinstance(row,dict) else None,correction=str(exc)))
        if errors:
            print(json.dumps(dict(report,status="FAIL",errors=errors)),file=sys.stderr)
            return 1
        print(json.dumps(dict(report,status="PASS",count=len(ids),manifest_sha256=hashlib.sha256(raw).hexdigest())))
        return 0
    except (ValueError,OSError) as exc:
        details = exc.details if isinstance(exc,WorkbookIssue) else {"correction":str(exc)}
        print(json.dumps({**report,**details,"status":"FAIL"}),file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
