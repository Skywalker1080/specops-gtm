'use client';
import {useEffect,useRef,useState} from 'react';
import L from 'leaflet';
import {isApproximate} from '../lib/map-links';
import {centers} from '../lib/markets';
export default function MapView({results,city,site,setSite}) {
  const host=useRef(null), map=useRef(null), handlers=useRef({}), picking=useRef(false);
  const [pick,setPick]=useState(false), [coords,setCoords]=useState(''), [tileError,setTileError]=useState(false);
  useEffect(()=>{handlers.current={setSite}},[setSite]);
  useEffect(()=>{
    const m=L.map(host.current,{zoomControl:false,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false}).setView([23.5,78.5],5);
    map.current=m;
    L.control.zoom({position:'topright'}).addTo(m);
    L.control.scale({imperial:false}).addTo(m);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'})
      .on('tileerror',()=>setTileError(true)).on('tileload',()=>setTileError(false)).addTo(m);
    let pin;
    m.on('click',e=>{
      if(!picking.current)return;
      pin?.remove();
      pin=L.circleMarker(e.latlng,{radius:6,color:'#222'}).addTo(m);
      setCoords(e.latlng.lat.toFixed(5)+', '+e.latlng.lng.toFixed(5));
      picking.current=false;setPick(false);
    });
    const observer=new ResizeObserver(()=>m.invalidateSize());
    observer.observe(host.current);
    return ()=>{observer.disconnect();m.stop();m.remove();map.current=null};
  },[]);
  useEffect(()=>{
    const m=map.current, group=L.layerGroup().addTo(m), bounds=[];
    function title(text){const el=document.createElement('span');el.textContent=text;return el}
    const focusCity=city||site?.city;
    const locations=new Map();
    for(const r of results) {
      if(!r.point || r.city.trim().toLowerCase()!==focusCity.trim().toLowerCase())continue;
      const key=[...r.point.slice(0,2),isApproximate(r.point)].join(',');
      if(!locations.has(key))locations.set(key,[]);
      locations.get(key).push(r);
    }
    for(const sites of locations.values()) {
      const xy=sites[0].point.slice(0,2);
      const selected=sites.some(r=>r.id===site?.id && r.city===site?.city);
      const shared=sites.length>1;
      const approximate=isApproximate(sites[0].point);
      const label=approximate?(shared?sites.length+' leads':sites[0].name)+' · '+sites[0].point[2]:shared?sites.length+' worksites at this pin':sites[0].name;
      const size=shared?22:selected?14:10;
      bounds.push(xy);
      const marker=L.marker(xy,{title:label,alt:label,icon:L.divIcon({
        className:['sitepin',selected?'selected':'',shared?'shared':'',approximate?'approximate':''].join(' '),
        html:shared?String(sites.length):'',iconSize:[size,size]
      })}).bindTooltip(title(label)).addTo(group);
      if(shared) {
        const menu=document.createElement('div');
        for(const r of sites){
          const button=document.createElement('button');
          button.type='button';button.textContent=r.name;
          button.onclick=()=>handlers.current.setSite(r);
          menu.append(button);
        }
        marker.bindPopup(menu);
      } else marker.on('click',()=>handlers.current.setSite(sites[0]));
    }
    if(site?.point)m.setView(site.point.slice(0,2),isApproximate(site.point)?12:17,{animate:false});
    else if(focusCity && bounds.length && !site)m.fitBounds(bounds,{padding:[30,30],maxZoom:15,animate:false});
    else if(focusCity && centers[focusCity])m.setView(centers[focusCity],13,{animate:false});
    else if(bounds.length)m.fitBounds(bounds,{padding:[40,40],maxZoom:14});
    else m.setView([23.5,78.5],5);
    return ()=>group.remove();
  },[results,city,site]);
  return <div className="mapwrap"><div className="map" ref={host} aria-label="Interactive worksite map"/><div className="tools"><button aria-pressed={pick} onClick={()=>{picking.current=!pick;setPick(!pick);setCoords('')}}>{pick?'Click a point…':'Drop a pin'}</button>{coords && <output>{coords}</output>}</div>{tileError && <div className="warning">Street tiles are unavailable.</div>}</div>;
}
