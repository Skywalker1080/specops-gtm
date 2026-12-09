import {currentManager} from '../../../lib/session';
import {fieldBrief} from '../../../lib/records';
export async function GET(request){
  const manager=await currentManager();
  if(!manager)return Response.json({error:'Sign in to your hub.'},{status:401,headers:{'Cache-Control':'private, no-store'}});
  const {searchParams}=new URL(request.url);
  const city=searchParams.get('city'),id=searchParams.get('id');
  if(!city||!id)return Response.json({error:'Choose a worksite.'},{status:400});
  const brief=await fieldBrief(manager,city,id);
  return Response.json(brief,{status:brief?200:404,headers:{'Cache-Control':'private, no-store'}});
}
