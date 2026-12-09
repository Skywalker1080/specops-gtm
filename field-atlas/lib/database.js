import postgres from 'postgres';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

let pool;
export function db() {
  if (!process.env.ATLAS_DATABASE_URL) throw Error('Supabase connection is not configured.');
  pool ??= postgres(process.env.ATLAS_DATABASE_URL, {
    ssl: {ca:readFileSync(join(process.cwd(),'lib/supabase-ca.pem'),'utf8'),rejectUnauthorized:true},
    prepare:false, max:2, connect_timeout:8, idle_timeout:20
  });
  return pool;
}

