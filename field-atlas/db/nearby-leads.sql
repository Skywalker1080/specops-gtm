begin;
create table field_hubs.hub_centres (
  city text primary key, lat double precision not null check(lat between -90 and 90),
  lon double precision not null check(lon between -180 and 180)
);
insert into field_hubs.hub_centres values
 ('Badnagar',23.05,75.38),('Betul',21.9,77.9),('Bhagalpur',25.25,86.98),
 ('Bhopal',23.2599,77.4126),('Bina',24.18,78.20),('Dewas',22.96,76.06),
 ('Firozabad',27.16,78.40),('Hisar',29.15,75.72),('Jaipur',26.9124,75.7873),
 ('Newai',26.36,75.79),('Puducherry',11.94,79.81),('Ujjain',23.18,75.79);
alter table field_hubs.hub_centres enable row level security;
create function field_hubs.nearby_origins(token bytea) returns setof field_hubs.hub_centres
language sql stable security definer set search_path='' as $$
 select c.* from field_hubs.current_manager(token) s join field_hubs.managers viewer using(username)
 join field_hubs.managers h on not h.is_admin and (viewer.is_admin or h.username=viewer.username)
 join field_hubs.hub_centres c on c.city=h.hub_name
$$;
create function field_hubs.nearby_leads(token bytea,origin_city text)
returns table(city text,id text,name text,address text,category text,owner text,km double precision,
 lat double precision,lon double precision,question text,scope text)
language sql stable security definer set search_path='' as $$
 with candidates as (
  select d.*,m.hub_name as owner,coalesce(d.lat,p.lat) as y,coalesce(d.lon,p.lon) as x
  from city_field_leads.atlas_directory d
  join field_hubs.managers hub on not hub.is_admin and lower(trim(d.city))=lower(hub.hub_name)
  left join field_hubs.assignments a on (a.city,a.id)=(d.city,d.id)
  left join field_hubs.managers m on m.username=a.manager
  left join field_hubs.lead_map_reference l on (l.city,l.id)=(d.city,d.id)
    and l.name_hash=md5(coalesce(d.name,'')) and l.address_hash=md5(coalesce(d.address,''))
  left join field_hubs.map_reference p on p.ref=l.ref
  where hub.hub_name<>origin_city and coalesce(d.decision,'') not ilike 'duplicate%'
    and coalesce(case when d.lat is null then p.label else d.label end,'') not ilike 'approximate%'
 ), distances as (
  select c.*, 12742.0*asin(sqrt(least(1.0,power(sin(radians(c.y-o.lat)/2),2)
    +cos(radians(o.lat))*cos(radians(c.y))*power(sin(radians(c.x-o.lon)/2),2)))) as distance
  from field_hubs.nearby_origins(token) o cross join candidates c
  where o.city=origin_city and c.y between -90 and 90 and c.x between -180 and 180
 )
 select d.city,d.id,d.name,d.address,d.category,d.owner,d.distance,d.y,d.x,d.question,d.scope
 from distances d where d.distance<=60 order by d.distance,d.city,d.id
$$;
revoke all on field_hubs.hub_centres from public,anon,authenticated,atlas_field_reader;
revoke all on function field_hubs.nearby_origins(bytea),field_hubs.nearby_leads(bytea,text) from public,anon,authenticated;
grant execute on function field_hubs.nearby_origins(bytea),field_hubs.nearby_leads(bytea,text) to atlas_field_reader;
commit;
