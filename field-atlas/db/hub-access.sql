begin;
create schema field_hubs;
revoke all on schema field_hubs from public,anon,authenticated;
create table field_hubs.managers (
 username text primary key, hub_name text not null unique, password_hash text not null,
 failed_attempts integer not null default 0, window_started timestamptz
);
create table field_hubs.assignments (
 city text not null, id text not null, manager text not null references field_hubs.managers(username),
 primary key(city,id)
);
create index assignments_for_manager on field_hubs.assignments(manager);
create table field_hubs.sessions (
 token_hash bytea primary key, manager text not null references field_hubs.managers(username),
 expires_at timestamptz not null
);

create function field_hubs.sign_in(login text, pass text, token_digest bytea) returns boolean
language plpgsql security definer set search_path='' as $$
declare account field_hubs.managers%rowtype;
begin
 select * into account from field_hubs.managers where username=login for update;
 if not found or octet_length(pass) not between 1 and 72 or octet_length(token_digest)<>32 then return false; end if;
 if account.window_started is null or account.window_started <= now()-interval '15 minutes' then
   account.window_started:=now(); account.failed_attempts:=0;
 end if;
 if account.failed_attempts>=10 then return false; end if;
 if extensions.crypt(pass,account.password_hash) is distinct from account.password_hash then
   update field_hubs.managers set failed_attempts=account.failed_attempts+1,window_started=account.window_started where username=login;
   return false;
 end if;
 update field_hubs.managers set failed_attempts=0,window_started=null where username=login;
 delete from field_hubs.sessions where expires_at<=now();
 insert into field_hubs.sessions values(token_digest,login,now()+interval '12 hours');
 return true;
end $$;
create function field_hubs.current_manager(token_digest bytea) returns table(username text,hub_name text)
language sql stable security definer set search_path='' as $$
 select m.username,m.hub_name from field_hubs.sessions s join field_hubs.managers m on m.username=s.manager
 where s.token_hash=token_digest and s.expires_at>now()
$$;
create function field_hubs.sign_out(token_digest bytea) returns void
language sql security definer set search_path='' as $$
 delete from field_hubs.sessions where token_hash=token_digest
$$;
revoke all on all tables in schema field_hubs from public,anon,authenticated;
revoke all on all functions in schema field_hubs from public,anon,authenticated;
grant usage on schema field_hubs to atlas_field_reader;
grant execute on all functions in schema field_hubs to atlas_field_reader;
grant select on field_hubs.assignments to atlas_field_reader;
commit;
