import {notFound,redirect} from 'next/navigation';
import {db} from '../../lib/database';
import {currentManager} from '../../lib/session';
import {saveStage} from './save';

export const dynamic='force-dynamic';
import {stages} from '../../lib/stages';
const formatDate=value=>new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(value);

export default async function Progress({searchParams}){
  const manager=await currentManager();
  if(!manager)redirect('/login');
  const p=await searchParams;
  const token=manager.tokenDigest;
  const sql=db();
  const leads=await sql`select * from field_hubs.lead_progress(${token}) order by changed_at desc nulls last,city,name,id`;
  const selected=p.id && leads.find(row=>row.city===p.city && row.id===p.id);
  if(p.id && !selected)notFound();
  const history=selected?await sql`select * from field_hubs.stage_history(${token},${selected.city},${selected.id}) order by revision desc`:[];
  const cities=[...new Set(leads.map(row=>row.city))].sort();
  const rows=leads.filter(row=>(!p.stage||row.stage===p.stage)&&(!p.hub||row.city===p.hub));
  return <main className="progress"><header className="heading"><h1>{manager.hub_name} <span>/ Lead progress</span></h1><a href="/">Worksite map</a></header>
    {selected?<><a href="/progress">← All assigned leads</a><section className="stagepanel">
      <small>{selected.city}</small><h2>{selected.name}</h2><p>Current stage · <strong>{selected.stage}</strong></p>
      <form action={saveStage} key={selected.revision}>
        <input type="hidden" name="city" value={selected.city}/><input type="hidden" name="id" value={selected.id}/><input type="hidden" name="revision" value={selected.revision}/>
        <label>Update stage<select name="stage" defaultValue={selected.stage}>{stages.map(s=><option key={s}>{s}</option>)}</select></label><button className="primary">Save stage</button>
      </form>
      {p.result==='saved'&&<p role="status">Stage saved.</p>}{p.result==='conflict'&&<p role="alert">Another update arrived. Review the latest stage before saving again.</p>}
      <a href={'/?'+new URLSearchParams({city:selected.city,site:selected.id})}>Open visit brief ↗</a>
    </section><h2>Change history</h2>{history.length?<ol>{history.map(e=><li key={e.revision}><strong>{e.previous_stage} → {e.stage}</strong><small>{e.actor} · {formatDate(e.changed_at)} IST</small></li>)}</ol>:<p>No stage changes recorded yet.</p>}</>:
    <><form className="filters" action="/progress"><label>Stage<select name="stage" defaultValue={p.stage||''}><option value="">All stages</option>{stages.map(s=><option key={s}>{s}</option>)}</select></label>
      {cities.length>1&&<label>Hub<select name="hub" defaultValue={p.hub||''}><option value="">All hubs</option>{cities.map(c=><option key={c}>{c}</option>)}</select></label>}<button>Apply filters</button></form>
      <p>{rows.length} assigned leads · Latest changes first</p><ul>{rows.map(r=><li key={JSON.stringify([r.city,r.id])}><a href={'/progress?'+new URLSearchParams({city:r.city,id:r.id})}><span><strong>{r.name}</strong><small>{r.city}{r.actor && ' · '+r.actor+' · '+formatDate(r.changed_at)+' IST'}</small></span><b>{r.stage}</b></a></li>)}</ul></>}
  </main>;
}
