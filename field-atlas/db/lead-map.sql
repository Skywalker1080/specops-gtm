begin;
create table if not exists field_hubs.map_reference (
  ref text primary key,
  lat double precision not null check (lat between -90 and 90),
  lon double precision not null check (lon between -180 and 180),
  label text not null,
  source_url text not null
);
create table if not exists field_hubs.lead_map_reference (
  city text not null, id text not null,
  name_hash text not null, address_hash text not null,
  ref text not null references field_hubs.map_reference,
  primary key(city,id)
);
alter table field_hubs.map_reference enable row level security;
alter table field_hubs.lead_map_reference enable row level security;
revoke all on field_hubs.map_reference,field_hubs.lead_map_reference from public,anon,authenticated,atlas_field_reader;

-- Keep hub access rules and all identifiers, assignments and history in place.
create or replace function field_hubs.directory(token bytea)
returns setof city_field_leads.atlas_directory
language sql stable security definer set search_path='' as $$
  with viewer as (
    select m.username,m.is_admin from field_hubs.current_manager(token) s
    join field_hubs.managers m using(username)
  )
  select d.city,d.id,d.name,d.category,d.locality,d.address,d.score,d.decision,
    coalesce(d.lat,p.lat),coalesce(d.lon,p.lon),
    case when d.lat is null then p.label else d.label end,
    case when d.lat is null and p.ref is not null then p.source_url else d.source_url end,
    d.place_id,coalesce(d.phone,b.business_phone),coalesce(d.notes,b.visit_notes),d.question,d.scope
  from city_field_leads.atlas_directory d
  left join city_field_leads.businesses b on (b.workbook_city,b.business_id)=(d.city,d.id)
  left join field_hubs.lead_map_reference l on (l.city,l.id)=(d.city,d.id)
    and l.name_hash=md5(coalesce(d.name,'')) and l.address_hash=md5(coalesce(d.address,''))
  left join field_hubs.map_reference p on p.ref=l.ref
  where (select is_admin from viewer) or exists (
    select 1 from field_hubs.assignments a
    where a.manager=(select username from viewer) and (a.city,a.id)=(d.city,d.id)
  )
$$;
create or replace function field_hubs.work_emails(token bytea,site_city text,site_id text)
returns table(name text,email text)
language sql stable security definer set search_path='' as $$
  with permitted as (
    select 1 from field_hubs.directory(token) d where d.city=site_city and d.id=site_id
  )
  select null::text,b.business_email from city_field_leads.businesses b
  where (b.workbook_city,b.business_id)=(site_city,site_id) and b.business_email is not null and exists(select from permitted)
  union
  select p.person_name,p.work_email from city_field_leads.people p
  where (p.workbook_city,p.business_id)=(site_city,site_id) and p.work_email is not null and exists(select from permitted)
$$;
revoke all on function field_hubs.work_emails(bytea,text,text) from public,anon,authenticated;
grant execute on function field_hubs.work_emails(bytea,text,text) to atlas_field_reader;
commit;
