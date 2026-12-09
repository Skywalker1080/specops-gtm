begin;
alter table field_hubs.managers add column is_admin boolean not null default false;
create function field_hubs.directory(token bytea)
returns setof city_field_leads.atlas_directory
language sql stable security definer set search_path='' as $$
  with viewer as (
    select m.username,m.is_admin from field_hubs.current_manager(token) s
    join field_hubs.managers m using(username)
  )
  select d.* from city_field_leads.atlas_directory d
  where (select is_admin from viewer) or exists (
    select 1 from field_hubs.assignments a
    where a.manager=(select username from viewer) and (a.city,a.id)=(d.city,d.id)
  )
$$;
create function field_hubs.regions(token bytea)
returns table(city text,id text,state_name text)
language sql stable security definer set search_path='' as $$
  select n.city,n.id,trim(split_part(n.market,',',-1))
  from national_field_leads.directory n
  join field_hubs.directory(token) d using(city,id)
$$;
create function field_hubs.contacts(token bytea,site_city text,site_id text)
returns setof city_field_leads.atlas_contacts
language sql stable security definer set search_path='' as $$
  select c.* from city_field_leads.atlas_contacts c
  where c.city=site_city and c.id=site_id and exists (
    select 1 from field_hubs.directory(token) d where d.city=site_city and d.id=site_id
  )
$$;
revoke all on all functions in schema field_hubs from public,anon,authenticated;
grant execute on all functions in schema field_hubs to atlas_field_reader;
revoke select on field_hubs.assignments from atlas_field_reader;
commit;
