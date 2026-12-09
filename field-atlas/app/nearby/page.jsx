import {redirect,notFound} from 'next/navigation';
import AtlasTabs from '../AtlasTabs';
import {currentManager} from '../../lib/session';
import {db} from '../../lib/database';
import {mapLinks} from '../../lib/map-links';

export const dynamic='force-dynamic';

export default async function Nearby({searchParams}) {
  const viewer=await currentManager();
  if(!viewer)redirect('/login');
  const sql=db();
  const origins=await sql`select city from field_hubs.nearby_origins(${viewer.tokenDigest}) order by city`;
  const {hub}=await searchParams;
  if(hub && !origins.some(row=>row.city===hub))notFound();
  const origin=hub || (origins.length===1 ? origins[0].city : '');
  const leads=origin ? await sql`select * from field_hubs.nearby_leads(${viewer.tokenDigest},${origin}) order by km,city,id` : [];
  return <main className="progress"><header className="heading"><h1>{viewer.hub_name} <span>/ Nearby leads</span></h1></header>
    <AtlasTabs active="nearby"/>
    {origins.length>1 && <form className="filters" action="/nearby"><label>View from hub<select name="hub" defaultValue={origin} required>
      <option value="" disabled>Select a hub</option>{origins.map(row=><option key={row.city}>{row.city}</option>)}
    </select></label><button>Show leads</button></form>}
    {origin && <><p>{leads.length} nearby leads within 60 km of {origin} city centre · Straight-line distance</p>
      {leads.length===0 ? <p>No worksite pins from other registered hub cities fall within this radius.</p> :
      <ul>{leads.map(lead=><li key={JSON.stringify([lead.city,lead.id])}><details>
        <summary><strong>{lead.name}</strong> · {lead.km.toFixed(1)} km<small>{lead.city} · {lead.owner?'Assigned to '+lead.owner:'Unassigned'}</small></summary>
        <p>{lead.category}</p><p>{lead.address}</p>
        {lead.question && <p><strong>What to confirm</strong> · {lead.question}</p>}
        {lead.scope && <p><strong>Site permissions</strong> · {lead.scope}</p>}
        <a href={mapLinks({...lead,point:[lead.lat,lead.lon]}).directions}>Get directions ↗</a>
      </details></li>)}</ul>}</>}
  </main>;
}
