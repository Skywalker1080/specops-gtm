'use client';
import {useState} from 'react';
import paths from '../lib/state-paths.json';
import {centers} from '../lib/markets';

// Natural Earth 1:10m admin-1 boundaries; positions use the same projection as the paths.
const cities={
  Badnagar:['Madhya Pradesh',58,147], Betul:['Madhya Pradesh',165,189],
  Bhagalpur:['Bihar',253,119], Bina:['Madhya Pradesh',162,135],
  Chhatarpur:['Madhya Pradesh',195,135], Tonk:['Rajasthan',62,129],
  Dewas:['Madhya Pradesh',143,166], Firozabad:['Uttar Pradesh',157,104],
  Hisar:['Haryana',70,78], Newai:['Rajasthan',59,114],
  Puducherry:['Puducherry',173,275], Ujjain:['Madhya Pradesh',60,169]
};
const modes=['Dot grid','Outline','State shade'];
export default function MarketMap({counts,stateCounts,markets,choose}){
  const [mode,setMode]=useState(modes[0]);
  const locations=new Map(markets.filter(m=>m.lat!=null && m.lon!=null).map(m=>[m.city,[m.lat,m.lon]]));
  const totals=stateCounts||{};
  const max=Math.max(1,...Object.values(totals));
  return <div className="marketmap"><nav aria-label="Map style">{modes.map(m=><button key={m} aria-pressed={mode===m} onClick={()=>setMode(m)}>{m}</button>)}</nav>
    <svg viewBox="-20 -10 390 365" aria-label={'India city markets, '+mode} role="group">
    <defs><pattern id="land-grid" width="3.5" height="3.5" patternUnits="userSpaceOnUse"><rect width="1.2" height="1.2" fill="#6b6b6b"/></pattern></defs>
    {paths.map(([state,d])=>{
      const n=totals[state]||0;
      const shade=n?['#4a4a4a','#777','#aaa','#e0e0e0'][Math.min(3,Math.floor(4*n/max))]:'#242424';
      return <path key={state} d={d} fillRule="evenodd" fill={mode==='Dot grid'?'url(#land-grid)':mode==='Outline'?'none':shade} stroke={mode==='Dot grid'?'none':'#626262'} strokeWidth=".65"><title>{state+' · '+n+' worksites'}</title></path>;
    })}
    {Object.entries(counts).map(([city,n])=>{
      const center=centers[city]||locations.get(city);
      if(!center)return null;
      const [lat,lon]=center,x=(lon-66)*10,y=(37-lat)*11;
      if(!cities[city]) return <g key={city} role="button" tabIndex="0" aria-label={city+', '+n+' worksites'}
        onClick={()=>choose(city)} onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose(city)}}}>
        <title>{city+' · '+n+' worksites'}</title><rect x={x-1.6} y={y-1.6} width="3.2" height="3.2" fill="white" stroke="#333" strokeWidth=".6"/>
      </g>;
      const [,tx,ty]=cities[city],left=tx<x,label=city+' '+n;
      return <g key={city} role="button" tabIndex="0" aria-label={city+', '+n+' worksites'} onClick={()=>choose(city)} onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose(city)}}}>
        <title>{label+' worksites'}</title><path d={`M${x} ${y} L${tx} ${ty}`} stroke="#929292" fill="none" strokeWidth=".8"/>
        <rect x={x-2} y={y-2} width="4" height="4" fill="white" stroke="#111" strokeWidth=".6"/>
        <text x={tx+(left?-2:2)} y={ty+3} textAnchor={left?'end':'start'}>{label}</text>
      </g>;
    })}</svg><small className="source">Boundaries · Natural Earth</small></div>;
}
