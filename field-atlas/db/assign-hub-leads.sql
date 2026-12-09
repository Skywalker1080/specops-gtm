-- Run once per new manager inside the provisioning transaction.
-- $1 is the manager username; $2 is the approved directory city.
with candidates as (
  select d.*,
    row_number() over (
      partition by lower(trim(d.name)), lower(trim(coalesce(d.address,'')))
      order by d.score desc nulls last, d.city, d.id
    ) as copy_number
  from city_field_leads.atlas_directory d
  where lower(trim(d.city)) = lower(trim($2))
    and coalesce(d.decision,'') not ilike 'duplicate%'
    and not exists (
      select 1 from field_hubs.assignments a where a.city=d.city and a.id=d.id
    )
)
insert into field_hubs.assignments (city,id,manager)
select city,id,$1 from candidates where copy_number=1
order by (decision in ('Priority outreach','Qualification call','Targeted verification')) desc nulls last, score desc nulls last, (nullif(trim(phone),'') is not null) desc,
  (lat is not null and lon is not null) desc, city,id
limit 40
returning city,id;
