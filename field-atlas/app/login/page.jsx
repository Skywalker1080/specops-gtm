import {currentManager} from '../../lib/session';
import {redirect} from 'next/navigation';
export const dynamic='force-dynamic';
export default async function Login({searchParams}){
  if(await currentManager())redirect('/');
  const error=(await searchParams).error==='1';
  return <main className="login"><h1>Field Atlas sign-in</h1><form action="/api/session" method="post">
    <label>Username<input name="username" autoComplete="username" required autoCapitalize="none" spellCheck="false"/></label>
    <label>Password<input type="password" name="password" autoComplete="current-password" required/></label>
    {error&&<p role="alert">Sign-in failed. Check your credentials or try again later.</p>}
    <button className="primary">Sign in</button>
  </form></main>;
}
