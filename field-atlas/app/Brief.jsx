'use client';
import {useEffect,useState} from 'react';
import {isApproximate,mapLinks} from '../lib/map-links';
function Phone({value}){
  if(!value)return null;
  const number=value.replace(/[^\d+]/g,'');
  if(!/^[+\d\s().-]+$/.test(value) || !/^\+?\d{7,15}$/.test(number))return <span>{value}</span>;
  return <a className="call" href={'tel:'+number}>Call {value}</a>;
}
export default function Brief({site,close}){
  const [brief,setBrief]=useState(null),[failed,setFailed]=useState(false),[retry,setRetry]=useState(0);
  useEffect(()=>{
    const controller=new AbortController();setBrief(null);setFailed(false);
    fetch('/api/brief?'+new URLSearchParams({city:site.city,id:site.id}),{signal:controller.signal})
      .then(r=>{if(!r.ok)throw Error();return r.json()})
      .then(setBrief).catch(()=>{if(!controller.signal.aborted)setFailed(true)});
    return ()=>controller.abort();
  },[site,retry]);
  const point=site.point;
  const links=mapLinks(site);
  const route=Boolean((point&&!isApproximate(point))||site.placeId);
  return <section className="brief" aria-label="Visit brief"><div className="briefhead"><small>{site.city} · {site.category}</small><button onClick={close} aria-label="Close visit brief">Close ×</button></div><h2>{site.name}</h2>
    <p className="address">{site.address||'Address unavailable'}</p><div className="briefactions"><a className="primary" href={route?links.directions:links.search} rel="noreferrer">{route?'Get directions':'Find address'} ↗</a><span>{site.evidenceUrl?<a href={site.evidenceUrl} rel="noreferrer">{point?.[2]||'Location source'} ↗</a>:point?point[2]:site.placeId?'Workbook-linked Google Maps listing':'Confirm the address before travel'}</span>{point?.[2]?.startsWith('Overture')&&<a href="/map-data-license" rel="noreferrer">Data license</a>}</div>
    {failed?<button onClick={()=>setRetry(retry+1)}>Retry visit details</button>:!brief?<p role="status">Loading visit details…</p>:<>
    {brief.stage&&<section><h3>Lead progress</h3><p>{brief.stage} · <a href={'/progress?'+new URLSearchParams({city:site.city,id:site.id})}>Update stage</a></p></section>}
    <section><h3>What to confirm</h3><p>{brief.question||brief.notes||'Confirm the skilled work performed at this site.'}</p></section>
    <section><h3>Who to contact</h3>{brief.email&&<p><a href={'mailto:'+brief.email}>{brief.email}</a></p>}{brief.phone && <p>Business · <Phone value={brief.phone}/></p>}{brief.people.map((p,i)=><div className="contact" key={i}><strong>{p.name}</strong> · {p.role}<small>{p.channel}</small><Phone value={p.phone}/>{p.email&&<p><a href={'mailto:'+p.email}>{p.email}</a></p>}</div>)}{!brief.phone&&!brief.email&&!brief.people.length&&<p>No published contact recorded.</p>}</section>
    <section><h3>Permission before recording</h3><p>{brief.scope||'Confirm site requirements. Obtain signed site permission and individual worker consent.'}</p></section>
    </>}
  </section>;
}
