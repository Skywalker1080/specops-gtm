import {cookies} from 'next/headers';
import {randomBytes,createHash} from 'node:crypto';
import {db} from './database';

const cookieName='atlas_hub_session';
const digest=value=>createHash('sha256').update(value).digest();
const cookieOptions={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax',path:'/'};

export async function currentManager(){
  const token=(await cookies()).get(cookieName)?.value;
  if(!token || !/^[a-f0-9]{64}$/.test(token))return null;
  const [manager]=await db()`select * from field_hubs.current_manager(${digest(token)})`;
  return manager ? {...manager, tokenDigest:digest(token)} : null;
}
export async function signIn(username,password){
  if(typeof username!=='string'||typeof password!=='string'||username.length>100||Buffer.byteLength(password)>72||!password)return false;
  const token=randomBytes(32).toString('hex');
  const [r]=await db()`select field_hubs.sign_in(${username.trim().toLowerCase()},${password},${digest(token)}) as accepted`;
  if(!r.accepted)return false;
  (await cookies()).set(cookieName,token,{...cookieOptions,maxAge:43200});
  return true;
}
export async function signOut(){
  const jar=await cookies(),token=jar.get(cookieName)?.value;
  if(token)await db()`select field_hubs.sign_out(${digest(token)})`;
  jar.set(cookieName,'',{...cookieOptions,maxAge:0});
}
