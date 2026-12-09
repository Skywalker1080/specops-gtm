-- Schema reference for existing source datasets. This file documents the live
-- table columns, constraints and view definitions. It is not an install migration.

create view city_field_leads.atlas_contacts as
 SELECT people.workbook_city AS city,
    people.business_id AS id,
    people.person_name AS name,
    people.role,
    people.work_phone AS phone,
    people.contact_type AS channel
   FROM city_field_leads.people
UNION
 SELECT contacts.city,
    contacts.id,
    contacts.name,
    contacts.role,
    contacts.phone,
    contacts.channel
   FROM national_field_leads.contacts;

create view city_field_leads.atlas_directory as
 SELECT b.workbook_city AS city,
    b.business_id AS id,
    b.business_name AS name,
    b.category,
    b.locality,
    b.address,
    s."Score /100" AS score,
    s."Outreach decision" AS decision,
    l.lat,
    l.lon,
    l.label,
    l.source_url,
    l.place_id,
    b.business_phone AS phone,
    b.visit_notes AS notes,
    s."Next verification question" AS question,
    s."Scope and approvals" AS scope
   FROM city_field_leads.businesses b
     LEFT JOIN city_field_leads.scoring s ON s.workbook_city = b.workbook_city AND s."Business ID" = b.business_id
     LEFT JOIN city_field_leads.worksite_locations l ON l.workbook_city = b.workbook_city AND l.business_id = b.business_id AND l.original_name = b.business_name AND NOT l.original_address IS DISTINCT FROM b.address
  WHERE NOT (EXISTS ( SELECT
           FROM national_field_leads.directory d
          WHERE d.city = b.workbook_city AND d.id = b.business_id))
UNION ALL
 SELECT d.city,
    d.id,
    d.name,
    d.category,
    d.locality,
    d.address,
    d.score,
    d.decision,
    COALESCE(l.lat, d.source_lat) AS lat,
    COALESCE(l.lon, d.source_lon) AS lon,
        CASE
            WHEN l.lat IS NOT NULL THEN l.label
            WHEN d.source_lat IS NOT NULL THEN 'Workbook map pin · verify entrance'::text
            ELSE NULL::text
        END AS label,
    COALESCE(l.source_url, d.map_url) AS source_url,
    l.place_id,
    d.phone,
    d.notes,
    d.question,
    d.scope
   FROM national_field_leads.directory d
     LEFT JOIN city_field_leads.worksite_locations l ON l.workbook_city = d.city AND l.business_id = d.id AND l.original_name = d.name AND NOT l.original_address IS DISTINCT FROM d.address;

create table city_field_leads.businesses (
  business_id text not null,
  business_name text,
  category text,
  market text,
  locality text,
  address text,
  site_type text,
  business_evidence text,
  business_phone text,
  business_email text,
  site_source_id text,
  phone_source_id text,
  email_source_id text,
  visit_notes text,
  map_url text,
  score_100 integer,
  workbook_city text not null,
  workbook_row integer,
  excel_metadata text,
  constraint businesses_pkey PRIMARY KEY (workbook_city, business_id),
  constraint businesses_workbook_city_workbook_row_key UNIQUE (workbook_city, workbook_row)
);

create table city_field_leads.people (
  person_id text not null,
  person_name text,
  role text,
  business_id text,
  business_name text,
  work_phone text,
  work_email text,
  contact_type text,
  role_source_id text,
  contact_source_id text,
  contact_evidence text,
  last_contacted text,
  outcome_next_step text,
  workbook_city text not null,
  workbook_row integer,
  excel_metadata text,
  constraint people_pkey PRIMARY KEY (workbook_city, person_id),
  constraint people_workbook_city_workbook_row_key UNIQUE (workbook_city, workbook_row)
);

create table city_field_leads.scoring (
  "Business ID" text not null,
  "Business name" text,
  "Score /100" integer,
  "Outreach decision" text,
  "A · Work /30" integer,
  "B · Person /20" integer,
  "C · Frequency /15" integer,
  "D · View /15" integer,
  "E · Credentials /10" integer,
  "F · Contact /10" integer,
  "Scope and approvals" text,
  "Next verification question" text,
  "Evidence and source references · 0 = unverified" text,
  "Site address" text,
  "Category" text,
  "Web source 1" text,
  "Web source 2" text,
  "Web source 3" text,
  workbook_city text not null,
  workbook_row integer,
  excel_metadata text,
  constraint scoring_pkey PRIMARY KEY (workbook_city, "Business ID"),
  constraint scoring_workbook_city_workbook_row_key UNIQUE (workbook_city, workbook_row)
);

create table city_field_leads.sources (
  source_id text not null,
  source_name text,
  source_url text,
  evidence text,
  workbook_city text not null,
  workbook_row integer,
  excel_metadata text,
  constraint sources_pkey PRIMARY KEY (workbook_city, source_id),
  constraint sources_workbook_city_workbook_row_key UNIQUE (workbook_city, workbook_row)
);

create table city_field_leads.worksite_locations (
  workbook_city text not null,
  business_id text not null,
  original_name text not null,
  original_address text,
  lat double precision,
  lon double precision,
  label text,
  source_url text,
  place_id text,
  constraint worksite_locations_check CHECK ((lat IS NULL) = (lon IS NULL) AND lat >= '-90'::integer::double precision AND lat <= 90::double precision AND lon >= '-180'::integer::double precision AND lon <= 180::double precision),
  constraint worksite_locations_check1 CHECK (lat IS NOT NULL OR place_id IS NOT NULL),
  constraint worksite_locations_pkey PRIMARY KEY (workbook_city, business_id),
  constraint worksite_locations_workbook_city_business_id_fkey FOREIGN KEY (workbook_city, business_id) REFERENCES city_field_leads.businesses(workbook_city, business_id)
);

create table national_field_leads.contacts (
  city text,
  id text,
  person_id text not null,
  name text,
  role text,
  phone text,
  channel text,
  constraint contacts_pkey PRIMARY KEY (person_id)
);

create table national_field_leads.directory (
  city text not null,
  id text not null,
  workbook_id text,
  book text,
  name text,
  category text,
  market text,
  locality text,
  address text,
  score integer,
  decision text,
  phone text,
  notes text,
  question text,
  scope text,
  map_url text,
  source_lat double precision,
  source_lon double precision,
  constraint directory_pkey PRIMARY KEY (city, id),
  constraint directory_workbook_id_key UNIQUE (workbook_id)
);

create table national_field_leads.records (
  sheet text not null,
  book text not null,
  source_row integer not null,
  payload jsonb not null,
  city_alias text,
  id_alias text,
  id text not null,
  constraint records_book_check CHECK (book = ANY (ARRAY['A'::text, 'B'::text, 'C'::text])),
  constraint records_book_sheet_source_row_key UNIQUE (book, sheet, source_row),
  constraint records_check CHECK ("left"(id, 2) = (book || '-'::text)),
  constraint records_check1 CHECK ((city_alias IS NULL) = (id_alias IS NULL)),
  constraint records_city_alias_id_alias_fkey FOREIGN KEY (city_alias, id_alias) REFERENCES city_field_leads.businesses(workbook_city, business_id),
  constraint records_pkey PRIMARY KEY (sheet, id),
  constraint records_sheet_check CHECK (sheet = ANY (ARRAY['sources'::text, 'businesses'::text, 'scoring'::text, 'people'::text])),
  constraint records_source_row_check CHECK (source_row > 1)
);
