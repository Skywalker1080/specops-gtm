begin;
create type field_hubs.lead_stage as enum (
 'Assigned','Shortlisted','Contacted','WhatsApp connected','Visit scheduled',
 'Visited','Pending approval','Contract signed','On hold','Declined'
);
create table field_hubs.stage_changes (
 city text not null, id text not null, revision integer not null,
 previous_stage field_hubs.lead_stage not null, stage field_hubs.lead_stage not null,
 actor text not null references field_hubs.managers(username), hub text not null,
 changed_at timestamptz not null default clock_timestamp(),
 primary key(city,id,revision), foreign key(city,id) references field_hubs.assignments(city,id)
);
alter table field_hubs.stage_changes enable row level security;
create function field_hubs.visible_assignments(token bytea) returns setof field_hubs.assignments
language sql stable security definer set search_path='' as $$
 select a.* from field_hubs.current_manager(token) s join field_hubs.managers m using(username)
 join field_hubs.assignments a on m.is_admin or a.manager=m.username
$$;
create function field_hubs.lead_progress(token bytea)
returns table(city text,id text,hub text,name text,stage text,revision integer,actor text,changed_at timestamptz)
language sql stable security definer set search_path='' as $$
 select a.city,a.id,a.manager,d.name,coalesce(e.stage::text,'Assigned'),coalesce(e.revision,0),e.actor,e.changed_at
 from field_hubs.visible_assignments(token) a join city_field_leads.atlas_directory d using(city,id)
 left join lateral (select * from field_hubs.stage_changes x where x.city=a.city and x.id=a.id order by x.revision desc limit 1) e on true
$$;
create function field_hubs.stage_history(token bytea,c text,i text) returns setof field_hubs.stage_changes
language sql stable security definer set search_path='' as $$
 select e.* from field_hubs.visible_assignments(token) a join field_hubs.stage_changes e using(city,id)
 where a.city=c and a.id=i order by e.revision desc
$$;
create function field_hubs.update_stage(token bytea,c text,i text,expected integer,target text) returns text
language plpgsql security definer set search_path='' as $$
declare who text; owner_hub text; last_event field_hubs.stage_changes%rowtype; prior field_hubs.lead_stage;
begin
 select v.username,a.manager into who,owner_hub from field_hubs.current_manager(token) v
 join field_hubs.managers m using(username) join field_hubs.assignments a on m.is_admin or a.manager=m.username
 where a.city=c and a.id=i for update of a;
 if not found then return 'denied'; end if;
 select * into last_event from field_hubs.stage_changes where city=c and id=i order by revision desc limit 1;
 if expected is distinct from coalesce(last_event.revision,0) then return 'conflict'; end if;
 prior:=coalesce(last_event.stage,'Assigned');
 if prior::text<>target then
   insert into field_hubs.stage_changes(city,id,revision,previous_stage,stage,actor,hub)
   values(c,i,expected+1,prior,target::field_hubs.lead_stage,who,owner_hub);
 end if;
 return 'saved';
end $$;
revoke all on function field_hubs.visible_assignments(bytea),field_hubs.lead_progress(bytea),field_hubs.stage_history(bytea,text,text),field_hubs.update_stage(bytea,text,text,integer,text) from public,anon,authenticated;
grant execute on function field_hubs.lead_progress(bytea),field_hubs.stage_history(bytea,text,text),field_hubs.update_stage(bytea,text,text,integer,text) to atlas_field_reader;
commit;
