import {signIn,signOut} from '../../../lib/session';
export async function POST(request){
  const origin=new URL(request.url).origin;
  if(request.headers.get('origin')!==origin)return new Response('Invalid request origin',{status:403});
  const data=await request.formData();
  let location='/login';
  if(data.get('action')==='logout')await signOut();
  else location=await signIn(data.get('username'),data.get('password'))?'/':'/login?error=1';
  return new Response(null,{status:303,headers:{Location:location,'Cache-Control':'no-store'}});
}
