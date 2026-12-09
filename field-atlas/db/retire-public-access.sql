begin;
revoke usage on schema city_field_leads,national_field_leads from atlas_field_reader;
do $$ begin
  if has_schema_privilege('atlas_field_reader','city_field_leads','USAGE')
     or has_schema_privilege('atlas_field_reader','national_field_leads','USAGE') then
    raise exception 'Legacy reader still has direct directory access';
  end if;
end $$;
commit;
