'use client';
import dynamic from 'next/dynamic';
import {useEffect,useMemo,useRef,useState} from 'react';
import AtlasTabs from './AtlasTabs';
import Brief from './Brief';
import {isApproximate,mapLinks} from '../lib/map-links';
const MarketMap=dynamic(()=>import('./MarketMap'),{ssr:false,loading:()=> <div className="maploading">Loading map…</div>});
const MapView=dynamic(()=>import('./MapView'),{ssr:false,loading:()=> <div className="maploading">Loading map…</div>});
const actionable=r=>['Priority outreach','Qualification call','Targeted verification'].includes(r.decision);
const fmt=n=>n.toLocaleString('en-IN');
async function readDirectory(params,signal) {
  const response=await fetch('/api/directory?'+params,{signal,cache:'no-store'});
  if (!response.ok) throw Error('Directory unavailable.');
  return response.json();
}
export default function Atlas({directoryTitle,hubName,initialPage,options,initialCity,initialSite}){
  const cities=options.markets.map(r=>r.city);
  const categories=options.categories;
  const [site,setSite]=useState(initialSite),[city,setCity]=useState(initialCity);
  const [scope,setScope]=useState('all'),[search,setSearch]=useState(''),[category,setCategory]=useState('');
  const [pins,setPins]=useState(false),[offset,setOffset]=useState(0),[pane,setPane]=useState(initialSite?'map':'list');
  const [page,setPage]=useState(initialPage),[busy,setBusy]=useState(false),[failure,setFailure]=useState(false),[retry,setRetry]=useState(0);
  const [markers,setMarkers]=useState([]),[mapError,setMapError]=useState(false),[mapRetry,setMapRetry]=useState(0);
  const query=useMemo(()=>new URLSearchParams({city,scope,search,category,pins:pins?'1':'0'}).toString(),[city,scope,search,category,pins]);
  const initialQuery=useRef(query);
  useEffect(()=>{
    if(query===initialQuery.current && !offset && !retry){
      setPage(initialPage);setFailure(false);setBusy(false);return;
    }
    const controller=new AbortController();
    setBusy(true);setFailure(false);
    const timer=setTimeout(async()=>{
      try {
        const result=await readDirectory(query+'&offset='+offset,controller.signal);
        if(!controller.signal.aborted) setPage(current=>offset?{...current,rows:[...current.rows,...result.rows]}:result);
      } catch {if(!controller.signal.aborted)setFailure(true);}
      finally {if(!controller.signal.aborted)setBusy(false);}
    },search?180:0);
    return ()=>{clearTimeout(timer);controller.abort();};
  },[query,offset,retry,initialPage,search]);
  const focusCity=city||site?.city;
  const pick=useRef(null);
  useEffect(()=>{
    const controller=new AbortController();
    setMarkers([]);setMapError(false);
    if(focusCity){
      const params=new URLSearchParams(query);params.set('city',focusCity);params.set('markers','1');
      readDirectory(params,controller.signal).then(rows=>{
        if(!controller.signal.aborted)setMarkers(rows.map(r=>({city:r.city,id:r.id,name:r.name,point:[r.lat,r.lon,r.label]})));
      }).catch(()=>{if(!controller.signal.aborted)setMapError(true);});
    }
    return ()=>{controller.abort();pick.current?.abort();};
  },[focusCity,query,mapRetry]);
  const results=page.rows,counts=page.counts,mapped=page.mapped;
  const resultCount=scope==='queue'?page.actionable:page.total;
  function clearSelection(){pick.current?.abort();setSite(null);setOffset(0);}
  function changeCity(c){clearSelection();setCity(c);}
  function select(r){pick.current?.abort();setSite(r);setPane('map');}
  async function selectMarker(marker){
    pick.current?.abort();
    const controller=new AbortController();pick.current=controller;
    try {
      const row=await readDirectory(new URLSearchParams({city:marker.city,id:marker.id}),controller.signal);
      if(!controller.signal.aborted)select(row);
    } catch {if(!controller.signal.aborted)setMapError(true);}
  }
  function reset(){changeCity('');setCategory('');setSearch('');setPins(false);}
  return <main><header className="heading"><h1>{hubName} <span>/ {directoryTitle}</span></h1><form method="post" action="/api/session"><input type="hidden" name="action" value="logout"/><button>Sign out</button></form></header><AtlasTabs active="map"/>
    <div className="toolbar"><input type="search" placeholder="SEARCH" aria-label="Search worksites" value={search} onChange={e=>{setSearch(e.target.value);clearSelection()}}/><select aria-label="Market" value={city} onChange={e=>changeCity(e.target.value)}><option value="">All markets</option>{cities.map(c=><option key={c}>{c}</option>)}</select><select aria-label="Category" value={category} onChange={e=>{setCategory(e.target.value);clearSelection()}}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><label><input type="checkbox" checked={pins} onChange={e=>{setPins(e.target.checked);clearSelection()}}/> Mapped only</label></div>
    <div className={'workspace pane-'+pane}><aside><nav aria-label="Worksite scope">{[['queue','Outreach queue',page.actionable],['all','All worksites',page.total]].map(([k,label,n])=><button key={k} aria-pressed={scope===k} onClick={()=>{clearSelection();setScope(k)}}>{label} <b>{fmt(n)}</b></button>)}</nav>
    <div className="listmeta">Highest score first</div><div className="rows">{results.map(r=><button key={JSON.stringify([r.city,r.id])} aria-pressed={site?.id===r.id && site.city===r.city} onClick={()=>select(r)}><span className="rowtop"><small>{r.city}</small><span className={'decision '+(actionable(r)?'actionable':'')}>{r.decision?.startsWith('Duplicate')?'Duplicate':r.decision||'Unscored'}</span></span><strong>{r.name}</strong><small>{r.category} · {isApproximate(r.point)?'Approximate area':r.point?'Worksite pin':r.placeId?'Maps listing':'Address search'}</small></button>)}{!busy&&!failure&&!results.length&&<div className="empty"><h2>No matching {scope==='queue'?'outreach leads':'worksites'}</h2><button onClick={()=>{reset();setScope('all')}}>Browse all worksites</button></div>}{busy&&<p role="status">Loading worksites…</p>}{failure&&<button onClick={()=>setRetry(n=>n+1)}>Retry directory</button>}{!busy&&!failure&&results.length<resultCount&&<button onClick={()=>setOffset(results.length)}>Show more ↓</button>}</div></aside>
    <section className="mapcard"><div className="maphead"><h2>{site?.city||city||'India'} <span>/ Worksite map</span></h2>{(site||city)&&<button onClick={()=>changeCity('')}>All markets</button>}</div>{site && !site.point ? <iframe key={JSON.stringify(["address-map",site.city,site.id])} sandbox="allow-scripts allow-same-origin allow-forms allow-top-navigation-by-user-activation" className="addresspreview" title={'Address search for '+site.name} referrerPolicy="no-referrer-when-downgrade" src={mapLinks(site).preview}/> : city||site?<MapView key={JSON.stringify([focusCity,site?.city,site?.id])} results={markers} {...{city,site}} setSite={selectMarker}/>:<MarketMap counts={counts} stateCounts={page.stateCounts} markets={options.markets} choose={changeCity}/>}
    <div className="mapfoot" aria-live="polite">{site&&!site.point?'Address search · check the result against the visit address':city||site?fmt(markers.length)+' mapped leads · dashed markers show approximate areas':Object.keys(counts).length+' markets · '+fmt(mapped)+' mapped leads, including approximate areas'}</div>
    {mapError&&<button onClick={()=>setMapRetry(n=>n+1)}>Retry map data</button>}{site&&<Brief key={JSON.stringify(["visit-brief",site.city,site.id])} site={site} close={()=>{pick.current?.abort();setSite(null)}}/>}</section></div><footer><span>{fmt(resultCount)} worksites</span><div className="mobiletoggle">{['list','map'].map(k=><button key={k} aria-pressed={pane===k} onClick={()=>setPane(k)}>{k==='list'?'Worksite list':'Map & brief'}</button>)}</div><span className="signature">FIELD ATLAS</span></footer></main>;
}
