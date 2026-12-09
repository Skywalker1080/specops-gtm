import {db} from './database';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';

let points = {};
try {
  points = JSON.parse(readFileSync(join(process.cwd(), 'data/coordinates.json'), 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
import statePaths from './state-paths.json';

const stateNames=new Map(statePaths.map(([name])=>[name.toLowerCase(),name]));
for (const [alias,name] of Object.entries({'nct of delhi':'Delhi','new delhi':'Delhi','orissa':'Odisha','pondicherry':'Puducherry','jammu & kashmir':'Jammu and Kashmir','andaman and nicobar islands':'Andaman and Nicobar'})) stateNames.set(alias,name);
const originalStates={Chhatarpur:'Madhya Pradesh',Tonk:'Rajasthan',Badnagar:'Madhya Pradesh',Betul:'Madhya Pradesh',Bhagalpur:'Bihar',Bina:'Madhya Pradesh',Dewas:'Madhya Pradesh',Firozabad:'Uttar Pradesh',Hisar:'Haryana',Newai:'Rajasthan',Puducherry:'Puducherry',Ujjain:'Madhya Pradesh'};

const queueDecisions = ['Priority outreach', 'Qualification call', 'Targeted verification'];
export const pageSize = 40;

function visibleSite(sql) {
  return sql`coalesce(decision,'') not ilike 'duplicate%'`;
}
function filters(sql, {city,category,search,pins}) {
  const terms = [visibleSite(sql)];
  if (city) terms.push(sql`lower(trim(city))=lower(trim(${city}::text))`);
  if (category) terms.push(sql`category=${category}`);
  if (pins) terms.push(sql`lat is not null and lon is not null`);
  if (search?.trim()) terms.push(sql`strpos(lower(concat_ws(' ',name,city,locality,address)),lower(${search.trim()}))>0`);
  return terms.reduce((left,right)=>sql`${left} and ${right}`);
}
function card({lat,lon,label,source_url,place_id,...row}) {
  const saved=points[row.city]?.[row.id];
  const point=lat!=null && lon!=null ? [lat,lon,label] :
    saved?.name===row.name && saved.address===row.address ? saved.point : null;
  return {...row,point,placeId:place_id,evidenceUrl:source_url};
}
function columns(sql) {
  return sql`city,id,name,category,locality,address,score,decision,lat,lon,label,source_url,place_id`;
}
function hubDirectory(sql,manager) {
  return sql`field_hubs.directory(${manager.tokenDigest}) directory`;
}

export async function fieldOptions(manager) {
  const sql=db();
  const [markets,categories]=await Promise.all([
    sql`select initcap(trim(city)) as city,avg(lat)::float8 as lat,avg(lon)::float8 as lon
        from ${hubDirectory(sql,manager)} where ${visibleSite(sql)} group by 1 order by 1`,
    sql`select distinct category from ${hubDirectory(sql,manager)} where ${visibleSite(sql)} order by category`
  ]);
  return {markets,categories:categories.map(row=>row.category)};
}
export async function fieldPage(manager,options={}) {
  const sql=db();
  const where=filters(sql,options);
  const eligible=sql`decision in ${sql(queueDecisions)}`;
  const queue=options.scope!=='all';
  const off=Math.max(0,Math.min(1000000,Math.trunc(Number(options.offset)||0)));
  const rows=await sql`select ${columns(sql)} from ${hubDirectory(sql,manager)}
    where ${where} and ${queue?eligible:sql`true`}
    order by score desc nulls last,name,city,id limit ${pageSize} offset ${off}`;
  if(off) return {rows:rows.map(card)};
  const groups=await sql`select initcap(trim(city)) as city, state_name,count(*)::int as all_count,count(*) filter(where ${eligible})::int as queue_count,
    count(lat) filter(where ${queue?eligible:sql`true`})::int as mapped
    from (select * from ${hubDirectory(sql,manager)} where ${where}) sites
    left join field_hubs.regions(${manager.tokenDigest}) region using(city,id)
    group by 1,state_name`;
  const counts=Object.create(null),stateCounts=Object.create(null);let total=0,actionable=0,mapped=0;
  for(const g of groups){
    const n=queue?g.queue_count:g.all_count;
    if(n) counts[g.city]=(counts[g.city]||0)+n;
    const state=stateNames.get(g.state_name?.toLowerCase())||originalStates[g.city];
    if(state && n) stateCounts[state]=(stateCounts[state]||0)+n;
    total+=g.all_count;actionable+=g.queue_count;mapped+=g.mapped;
  }
  return {rows:rows.map(card),counts:{...counts},stateCounts:{...stateCounts},total,actionable,mapped};
}
export async function fieldSite(manager,city,id) {
  const sql=db();const [row]=await sql`select ${columns(sql)} from ${hubDirectory(sql,manager)} where city=${city} and id=${id}`;
  return row?card(row):null;
}
export async function fieldMarkers(manager,options) {
  if(!options.city)return [];
  const sql=db();
  return sql`select city,id,name,lat,lon,label from ${hubDirectory(sql,manager)}
    where ${filters(sql,{...options,pins:true})} and
    ${options.scope==='all'?sql`true`:sql`decision in ${sql(queueDecisions)}`} order by id`;
}
export async function fieldBrief(manager,city,id) {
  const sql=db();
  const [row]=await sql`select phone,notes,question,scope from ${hubDirectory(sql,manager)} where city=${city} and id=${id}`;
  if(!row)return null;
  const people=await sql`select name,role,phone,channel from field_hubs.contacts(${manager.tokenDigest},${city},${id})
    order by (phone is not null) desc,name`;
  const [assignment]=await sql`select stage from field_hubs.lead_progress(${manager.tokenDigest}) where city=${city} and id=${id}`;
  const emails=await sql`select name,email from field_hubs.work_emails(${manager.tokenDigest},${city},${id})`;
  return {...row,email:emails.find(e=>e.name===null)?.email,
    people:people.map(p=>({...p,email:emails.find(e=>e.name===p.name)?.email})),stage:assignment?.stage};
}
