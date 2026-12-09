import {redirect} from 'next/navigation';
import {currentManager} from '../lib/session';
import Atlas from './Atlas';
import {fieldPage,fieldOptions,fieldSite} from '../lib/records';
export const dynamic='force-dynamic';
export default async function Page({searchParams}){
  const manager=await currentManager();
  if(!manager)redirect('/login');
  const p=await searchParams;
  const options=await fieldOptions(manager);
  const requestedCity=typeof p.city==='string'?p.city.trim().toLowerCase():'';
  const city=options.markets.find(r=>r.city.toLowerCase()===requestedCity)?.city||(options.markets.length===1?options.markets[0].city:'');
  const [page,site]=await Promise.all([fieldPage(manager,{city,scope:'all'}),city&&p.site?fieldSite(manager,p.city||city,p.site):null]);
  return <Atlas directoryTitle={manager.username==='atlas-admin'?'National directory':'Assigned leads'} hubName={manager.hub_name} key={city+'|'+(p.site||'')} initialPage={page} options={options} initialCity={city} initialSite={site}/>;
}
