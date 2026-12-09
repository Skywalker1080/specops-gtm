import {currentManager} from '../../../lib/session';
import {fieldPage,fieldMarkers,fieldSite} from '../../../lib/records';

export async function GET(request) {
  const manager=await currentManager();
  if(!manager)return Response.json({error:'Sign in to your hub.'},{status:401,headers:{'Cache-Control':'private, no-store'}});
  const p=new URL(request.url).searchParams;
  const city=p.get('city')||'';
  const options={city,category:p.get('category'),scope:p.get('scope'),search:p.get('search'),pins:p.get('pins')==='1',offset:p.get('offset')};
  let data;
  if(p.has('id') && city) data=await fieldSite(manager,city,p.get('id'));
  else if(p.has('markers')) data=await fieldMarkers(manager,options);
  else data=await fieldPage(manager,options);
  return Response.json(data,{status:data===null?404:200,headers:{'Cache-Control':'private, no-store'}});
}
