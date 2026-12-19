-- PROMADE GROUP quote, appointment and team administration schema.
-- No actual services, prices, availability, or customer data are seeded here.
create extension if not exists pgcrypto;

create table public.team_members (
 user_id uuid primary key references auth.users(id) on delete cascade,
 email text not null, full_name text not null,
 role text not null default 'staff' check(role in ('owner','admin','staff')),
 active boolean not null default true, created_at timestamptz not null default now()
);
create table public.quote_requests (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 status text not null default 'new' check(status in ('new','reviewing','quote_sent','approved','scheduled','completed','cancelled')),
 request_kind text not null check(request_kind in ('quote','appointment')),
 category text not null check(category in ('residential','commercial')),
 contact_name text not null check(length(contact_name) between 1 and 120),
 contact_email text not null check(length(contact_email)<=254), contact_phone text not null check(length(contact_phone)<=40),
 address_line text not null check(length(address_line)<=240), city text not null check(length(city)<=100),
 state text not null default 'CA' check(state='CA'), zip_code text not null check(zip_code ~ '^\d{5}(-\d{4})?$'),
 property_type text not null check(length(property_type)<=100), approx_size integer check(approx_size between 1 and 10000000),
 cleaning_description text not null check(length(cleaning_description)<=5000), frequency text not null default '',
 preferred_date date not null, preferred_time text not null, alternate_date date, alternate_time text,
 additional_details text not null default '' check(length(additional_details)<=5000),
 consent_to_contact boolean not null check(consent_to_contact), preliminary_estimate numeric(12,2)
);
create table public.service_options (
 id uuid primary key default gen_random_uuid(), category text not null check(category in ('residential','commercial')),
 name text not null check(length(name) between 1 and 120), description text not null default '',
 active boolean not null default true, sort_order integer not null default 0, created_at timestamptz not null default now()
);
create table public.estimate_rules (
 id uuid primary key default gen_random_uuid(), category text check(category in ('residential','commercial')),
 property_type text, frequency text, zip_code text check(zip_code is null or zip_code ~ '^\d{5}(-\d{4})?$'),
 min_size integer check(min_size is null or min_size>0), max_size integer check(max_size is null or max_size>=min_size),
 base_amount numeric(12,2) check(base_amount is null or base_amount>=0), per_sqft numeric(12,4) check(per_sqft is null or per_sqft>=0),
 active boolean not null default true, created_at timestamptz not null default now(), check(base_amount is not null or per_sqft is not null)
);
create table public.team_availability (
 id uuid primary key default gen_random_uuid(), weekday smallint not null check(weekday between 0 and 6),
 start_time time not null, end_time time not null check(end_time>start_time), active boolean not null default true,
 team_label text not null default '', created_at timestamptz not null default now()
);

create or replace function public.is_active_team_member() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.team_members where user_id=auth.uid() and active)
$$;
create or replace function public.is_team_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.team_members where user_id=auth.uid() and active and role in ('owner','admin'))
$$;
create or replace function public.is_team_owner() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.team_members where user_id=auth.uid() and active and role='owner')
$$;
revoke all on function public.is_active_team_member(),public.is_team_admin(),public.is_team_owner() from public;
grant execute on function public.is_active_team_member(),public.is_team_admin(),public.is_team_owner() to authenticated;

-- An admin may edit staff access, but only an owner can change roles or owner accounts.
create or replace function public.guard_team_member_changes() returns trigger language plpgsql security definer set search_path=public as $$
begin
 if auth.uid() is not null and not public.is_team_owner() then
   if old.role='owner' or new.role is distinct from old.role then raise exception 'Only an owner may change team roles or owner access'; end if;
 end if;
 return new;
end $$;
create trigger guard_team_member_changes before update on public.team_members for each row execute function public.guard_team_member_changes();

alter table public.team_members enable row level security;
alter table public.quote_requests enable row level security;
alter table public.service_options enable row level security;
alter table public.estimate_rules enable row level security;
alter table public.team_availability enable row level security;
create policy team_read on public.team_members for select to authenticated using(public.is_active_team_member());
create policy team_admin_write on public.team_members for all to authenticated using(public.is_team_admin()) with check(public.is_team_admin());
create policy requests_client_insert on public.quote_requests for insert to anon,authenticated with check(consent_to_contact is true and status='new' and preliminary_estimate is null);
create policy requests_team_read on public.quote_requests for select to authenticated using(public.is_active_team_member());
create policy requests_team_update on public.quote_requests for update to authenticated using(public.is_active_team_member()) with check(public.is_active_team_member());
create policy services_public_active_read on public.service_options for select to anon,authenticated using(active or public.is_active_team_member());
create policy services_admin_write on public.service_options for all to authenticated using(public.is_team_admin()) with check(public.is_team_admin());
create policy rules_admin_all on public.estimate_rules for all to authenticated using(public.is_team_admin()) with check(public.is_team_admin());
create policy availability_admin_all on public.team_availability for all to authenticated using(public.is_team_admin()) with check(public.is_team_admin());
grant select,insert,update on public.quote_requests to anon,authenticated;
grant select,insert,update,delete on public.team_members,public.service_options,public.estimate_rules,public.team_availability to authenticated;
grant select on public.service_options to anon;

create or replace function public.get_preliminary_estimate(p_category text,p_property_type text,p_frequency text,p_zip_code text,p_size integer)
returns numeric language sql stable security definer set search_path=public as $$
 select round(coalesce(r.base_amount,0)+coalesce(r.per_sqft,0)*coalesce(p_size,0),2) from public.estimate_rules r
 where r.active and (r.category is null or r.category=p_category) and (r.property_type is null or r.property_type=p_property_type)
 and (r.frequency is null or r.frequency=p_frequency) and (r.zip_code is null or r.zip_code=p_zip_code)
 and (r.min_size is null or p_size>=r.min_size) and (r.max_size is null or p_size<=r.max_size) and (r.per_sqft is null or p_size is not null)
 order by (r.zip_code is not null)::int+(r.property_type is not null)::int+(r.frequency is not null)::int+(r.category is not null)::int desc,r.min_size desc nulls last limit 1
$$;
grant execute on function public.get_preliminary_estimate(text,text,text,text,integer) to anon,authenticated;

-- Create the first Auth user in Supabase, then run once from the SQL editor:
-- insert into public.team_members(user_id,email,full_name,role)
-- select id,email,'PROMADE GROUP Owner','owner' from auth.users where email='OWNER_EMAIL_HERE';
