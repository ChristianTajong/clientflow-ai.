-- ============================================================================
-- CLIENTFLOW AI — SUPABASE POSTGRESQL SCHEMA, TRIGGERS & ROW LEVEL SECURITY
-- Run this entire script once in your Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  role text not null default 'agency_owner' check (role in ('agency_owner', 'super_admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'super_admin'
  );
$$;

create table if not exists public.subscription_plans (
  id text primary key,
  name text not null,
  price_monthly numeric not null default 39,
  monthly_messages integer not null default 1500,
  badge text not null default '',
  popular boolean not null default false,
  checkout_url text,
  description text not null default '',
  features jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.subscription_plans enable row level security;

insert into public.subscription_plans (id, name, price_monthly, monthly_messages, badge, popular, checkout_url, description, features)
values
  (
    'starter',
    'STARTER',
    39,
    1500,
    'Starter Plan',
    false,
    'https://selar.com/52yq20j52k',
    'Essential 24/7 AI property enquiry, viewing intake, and multi-language chat for local agencies.',
    '["1,500 AI assistant messages/month", "Multi-currency listings & international addresses", "Viewing & consultation request capture", "Embeddable website chat widget"]'::jsonb
  ),
  (
    'professional',
    'PROFESSIONAL',
    79,
    6000,
    'Most Popular',
    true,
    null,
    'Built for active real estate teams managing buyers, renters, sellers, and human handovers.',
    '["6,000 AI assistant messages/month", "Multi-language assistant responses", "Human handover escalation alerts", "Lead CRM, conversations & viewing workflows"]'::jsonb
  ),
  (
    'business_plus',
    'BUSINESS PLUS',
    149,
    25000,
    'Global Scale',
    false,
    null,
    'Designed for multi-branch brokerages and high-volume international real estate portfolios.',
    '["25,000 AI assistant messages/month", "Unlimited listings, FAQs & global regions", "Selar webhook & CRM readiness", "Priority onboarding & support"]'::jsonb
  )
on conflict (id) do nothing;

create table if not exists public.agencies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users(id) on delete cascade,
  owner_name text not null,
  owner_email text not null,
  public_widget_token text not null unique,
  name text not null,
  country text not null default 'Cameroon',
  city text not null default '',
  region text not null default '',
  postal_code text not null default '',
  street_address text not null default '',
  time_zone text not null default 'Africa/Douala (WAT, UTC+1)',
  currency text not null default 'USD',
  primary_language text not null default 'English',
  supported_languages text[] not null default array['English'],
  phone text not null default '',
  hours text not null default 'Mon–Fri: 9:00 AM – 6:00 PM',
  website text not null default '',
  description text not null default '',
  viewing_policy text not null default 'Property viewings are scheduled as pending requests until an agent confirms availability.',
  enquiry_policy text not null default 'Buyer and tenant enquiries are reviewed by our licensed team.',
  ai_instructions text not null default 'Only use approved agency listings, prices, and policies. Offer human handover when unsure.',
  brand_color text not null default '#2563EB',
  plan_id text not null default 'starter' references public.subscription_plans(id),
  subscription_status text not null default 'pending_activation' check (subscription_status in ('pending_activation', 'active', 'suspended')),
  messages_used integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.agencies enable row level security;

create or replace function public.is_active_agency_owner(target_agency_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.agencies
    where id = target_agency_id
      and owner_id = auth.uid()
      and subscription_status = 'active'
  );
$$;

create table if not exists public.property_listings (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid not null references public.agencies(id) on delete cascade,
  title text not null,
  listing_type text not null default 'Sale',
  price numeric not null default 0,
  currency text not null default 'USD',
  billing_note text not null default '',
  city text not null default '',
  region text not null default '',
  country text not null default '',
  postal_code text not null default '',
  neighborhood text not null default '',
  available boolean not null default true,
  summary text not null default '',
  created_at timestamptz not null default now()
);

alter table public.property_listings enable row level security;

create table if not exists public.agency_faqs (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid not null references public.agencies(id) on delete cascade,
  question text not null,
  answer text not null,
  created_at timestamptz not null default now()
);

alter table public.agency_faqs enable row level security;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid not null references public.agencies(id) on delete cascade,
  name text not null,
  phone text not null default '',
  email text not null default '',
  country text not null default '',
  language text not null default 'English',
  interest text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid not null references public.agencies(id) on delete cascade,
  visitor_name text not null default 'Website Visitor',
  language text not null default 'English',
  status text not null default 'ai_active' check (status in ('ai_active', 'human_handover', 'closed')),
  messages jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.conversations enable row level security;

create table if not exists public.viewing_requests (
  id uuid primary key default gen_random_uuid(),
  agency_id uuid not null references public.agencies(id) on delete cascade,
  lead_name text not null,
  phone text not null default '',
  email text not null default '',
  country text not null default '',
  property_or_service text not null default '',
  preferred_date text not null default '',
  preferred_time text not null default '',
  notes text not null default '',
  status text not null default 'pending_confirmation' check (status in ('pending_confirmation', 'confirmed', 'declined')),
  created_at timestamptz not null default now()
);

alter table public.viewing_requests enable row level security;

create index if not exists idx_agencies_owner_id on public.agencies(owner_id);
create index if not exists idx_agencies_widget_token on public.agencies(public_widget_token);
create index if not exists idx_agencies_status on public.agencies(subscription_status);
create index if not exists idx_listings_agency_id on public.property_listings(agency_id);
create index if not exists idx_faqs_agency_id on public.agency_faqs(agency_id);
create index if not exists idx_leads_agency_id on public.leads(agency_id);
create index if not exists idx_conversations_agency_id on public.conversations(agency_id);
create index if not exists idx_viewing_requests_agency_id on public.viewing_requests(agency_id);

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_agency_name text;
  v_primary_lang text;
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    'agency_owner'
  )
  on conflict (id) do nothing;

  v_agency_name := nullif(trim(coalesce(new.raw_user_meta_data->>'agency_name', '')), '');
  v_primary_lang := coalesce(nullif(new.raw_user_meta_data->>'primary_language', ''), 'English');

  if v_agency_name is not null then
    insert into public.agencies (
      owner_id, owner_name, owner_email, public_widget_token, name, country, currency,
      primary_language, supported_languages, website, plan_id, subscription_status
    )
    values (
      new.id,
      coalesce(new.raw_user_meta_data->>'full_name', ''),
      new.email,
      coalesce(nullif(new.raw_user_meta_data->>'public_widget_token', ''), 'cf_pub_' || replace(gen_random_uuid()::text, '-', '')),
      v_agency_name,
      coalesce(nullif(new.raw_user_meta_data->>'country', ''), 'Cameroon'),
      coalesce(nullif(new.raw_user_meta_data->>'currency', ''), 'USD'),
      v_primary_lang,
      array[v_primary_lang, 'English'],
      coalesce(new.raw_user_meta_data->>'website', ''),
      coalesce(nullif(new.raw_user_meta_data->>'plan_id', ''), 'starter'),
      'pending_activation'
    )
    on conflict (owner_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

drop policy if exists "Users read own profile or super admin reads all" on public.profiles;
create policy "Users read own profile or super admin reads all"
  on public.profiles for select
  using (id = auth.uid() or public.is_super_admin());

drop policy if exists "Users update own full_name" on public.profiles;
create policy "Users update own full_name"
  on public.profiles for update
  using (id = auth.uid())
  with check (id = auth.uid() and role = (select role from public.profiles where id = auth.uid()));

drop policy if exists "Anyone can read subscription plans" on public.subscription_plans;
create policy "Anyone can read subscription plans"
  on public.subscription_plans for select
  using (true);

drop policy if exists "Only super admin updates subscription plans" on public.subscription_plans;
create policy "Only super admin updates subscription plans"
  on public.subscription_plans for update
  using (public.is_super_admin())
  with check (public.is_super_admin());

drop policy if exists "Owner reads own agency or super admin reads all" on public.agencies;
create policy "Owner reads own agency or super admin reads all"
  on public.agencies for select
  using (owner_id = auth.uid() or public.is_super_admin());

drop policy if exists "Authenticated user inserts own pending agency" on public.agencies;
create policy "Authenticated user inserts own pending agency"
  on public.agencies for insert
  with check (owner_id = auth.uid() and subscription_status = 'pending_activation');

drop policy if exists "Owner updates own profile fields without changing status" on public.agencies;
create policy "Owner updates own profile fields without changing status"
  on public.agencies for update
  using (owner_id = auth.uid())
  with check (
    owner_id = auth.uid()
    and subscription_status = (select subscription_status from public.agencies where id = agencies.id)
  );

drop policy if exists "Super admin updates any agency" on public.agencies;
create policy "Super admin updates any agency"
  on public.agencies for update
  using (public.is_super_admin())
  with check (public.is_super_admin());

drop policy if exists "Active tenant or super admin reads listings" on public.property_listings;
create policy "Active tenant or super admin reads listings"
  on public.property_listings for select
  using (public.is_active_agency_owner(agency_id) or public.is_super_admin());

drop policy if exists "Active tenant inserts own listings" on public.property_listings;
create policy "Active tenant inserts own listings"
  on public.property_listings for insert
  with check (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant updates own listings" on public.property_listings;
create policy "Active tenant updates own listings"
  on public.property_listings for update
  using (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant deletes own listings" on public.property_listings;
create policy "Active tenant deletes own listings"
  on public.property_listings for delete
  using (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant or super admin reads faqs" on public.agency_faqs;
create policy "Active tenant or super admin reads faqs"
  on public.agency_faqs for select
  using (public.is_active_agency_owner(agency_id) or public.is_super_admin());

drop policy if exists "Active tenant inserts own faqs" on public.agency_faqs;
create policy "Active tenant inserts own faqs"
  on public.agency_faqs for insert
  with check (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant updates own faqs" on public.agency_faqs;
create policy "Active tenant updates own faqs"
  on public.agency_faqs for update
  using (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant deletes own faqs" on public.agency_faqs;
create policy "Active tenant deletes own faqs"
  on public.agency_faqs for delete
  using (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant or super admin reads leads" on public.leads;
create policy "Active tenant or super admin reads leads"
  on public.leads for select
  using (public.is_active_agency_owner(agency_id) or public.is_super_admin());

drop policy if exists "Active tenant manages own leads" on public.leads;
create policy "Active tenant manages own leads"
  on public.leads for all
  using (public.is_active_agency_owner(agency_id))
  with check (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant or super admin reads conversations" on public.conversations;
create policy "Active tenant or super admin reads conversations"
  on public.conversations for select
  using (public.is_active_agency_owner(agency_id) or public.is_super_admin());

drop policy if exists "Active tenant manages own conversations" on public.conversations;
create policy "Active tenant manages own conversations"
  on public.conversations for all
  using (public.is_active_agency_owner(agency_id))
  with check (public.is_active_agency_owner(agency_id));

drop policy if exists "Active tenant or super admin reads viewing requests" on public.viewing_requests;
create policy "Active tenant or super admin reads viewing requests"
  on public.viewing_requests for select
  using (public.is_active_agency_owner(agency_id) or public.is_super_admin());

drop policy if exists "Active tenant updates own viewing requests" on public.viewing_requests;
create policy "Active tenant updates own viewing requests"
  on public.viewing_requests for update
  using (public.is_active_agency_owner(agency_id));

create or replace function public.get_public_widget_agencies()
returns table (
  id uuid,
  public_widget_token text,
  name text,
  country text,
  city text,
  region text,
  postal_code text,
  street_address text,
  time_zone text,
  currency text,
  primary_language text,
  supported_languages text[],
  phone text,
  hours text,
  subscription_status text,
  listings jsonb,
  faqs jsonb
)
language sql
stable
security definer
set search_path = public
as $$
  select
    a.id, a.public_widget_token, a.name, a.country, a.city, a.region,
    a.postal_code, a.street_address, a.time_zone, a.currency,
    a.primary_language, a.supported_languages, a.phone, a.hours, a.subscription_status,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', l.id, 'title', l.title, 'listingType', l.listing_type, 'price', l.price,
        'currency', l.currency, 'billingNote', l.billing_note, 'city', l.city,
        'region', l.region, 'country', l.country, 'postalCode', l.postal_code,
        'neighborhood', l.neighborhood, 'available', l.available, 'summary', l.summary
      ))
      from public.property_listings l
      where l.agency_id = a.id and l.available = true
    ), '[]'::jsonb) as listings,
    coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', f.id, 'question', f.question, 'answer', f.answer
      ))
      from public.agency_faqs f
      where f.agency_id = a.id
    ), '[]'::jsonb) as faqs
  from public.agencies a
  where a.subscription_status = 'active';
$$;

grant execute on function public.get_public_widget_agencies() to anon, authenticated;

create or replace function public.log_public_chat_message(
  p_widget_token text,
  p_visitor_name text,
  p_language text,
  p_customer_text text,
  p_ai_reply text,
  p_handover boolean default false
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_agency_id uuid;
  v_conv_id uuid;
  v_new_msgs jsonb;
  v_clean_customer text;
  v_clean_reply text;
begin
  v_clean_customer := left(trim(coalesce(p_customer_text, '')), 1000);
  v_clean_reply := left(trim(coalesce(p_ai_reply, '')), 2000);

  if v_clean_customer = '' or v_clean_reply = '' then
    raise exception 'Message content cannot be empty';
  end if;

  select id into v_agency_id
  from public.agencies
  where public_widget_token = p_widget_token
    and subscription_status = 'active';

  if v_agency_id is null then
    raise exception 'Agency widget is inactive or not found';
  end if;

  if (
    select count(*) from public.conversations
    where agency_id = v_agency_id and updated_at > now() - interval '5 minutes'
  ) > 30 then
    raise exception 'Too many requests. Please wait a moment and try again.';
  end if;

  v_new_msgs := jsonb_build_array(
    jsonb_build_object('sender', 'customer', 'text', v_clean_customer),
    jsonb_build_object('sender', 'ai', 'text', v_clean_reply)
  );

  select id into v_conv_id
  from public.conversations
  where agency_id = v_agency_id
    and visitor_name = left(coalesce(nullif(trim(p_visitor_name), ''), 'Website Visitor'), 100)
  order by updated_at desc
  limit 1;

  if v_conv_id is null then
    insert into public.conversations (agency_id, visitor_name, language, status, messages)
    values (
      v_agency_id,
      left(coalesce(nullif(trim(p_visitor_name), ''), 'Website Visitor'), 100),
      left(coalesce(nullif(trim(p_language), ''), 'English'), 40),
      case when p_handover then 'human_handover' else 'ai_active' end,
      v_new_msgs
    );
  else
    update public.conversations
    set messages = messages || v_new_msgs,
        language = left(coalesce(nullif(trim(p_language), ''), language), 40),
        status = case when p_handover then 'human_handover' else status end,
        updated_at = now()
    where id = v_conv_id;
  end if;

  update public.agencies
  set messages_used = messages_used + 1
  where id = v_agency_id;
end;
$$;

grant execute on function public.log_public_chat_message(text, text, text, text, text, boolean) to anon, authenticated;

create or replace function public.submit_public_viewing_request(
  p_widget_token text,
  p_lead_name text,
  p_phone text,
  p_email text,
  p_country text,
  p_language text,
  p_property_or_service text,
  p_preferred_date text,
  p_preferred_time text,
  p_notes text default ''
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_agency_id uuid;
  v_req_id uuid;
begin
  if trim(coalesce(p_lead_name, '')) = '' or trim(coalesce(p_email, '')) = '' then
    raise exception 'Name and email are required';
  end if;

  if position('@' in trim(p_email)) < 2 then
    raise exception 'Valid email address is required';
  end if;

  select id into v_agency_id
  from public.agencies
  where public_widget_token = p_widget_token
    and subscription_status = 'active';

  if v_agency_id is null then
    raise exception 'Agency widget is inactive or not found';
  end if;

  if (
    select count(*) from public.viewing_requests
    where agency_id = v_agency_id and created_at > now() - interval '10 minutes'
  ) > 15 then
    raise exception 'Too many viewing requests submitted recently. Please try again shortly.';
  end if;

  insert into public.viewing_requests (
    agency_id, lead_name, phone, email, country, property_or_service, preferred_date, preferred_time, notes, status
  )
  values (
    v_agency_id,
    left(trim(p_lead_name), 120),
    left(trim(coalesce(p_phone, '')), 50),
    left(trim(p_email), 160),
    left(trim(coalesce(p_country, '')), 80),
    left(trim(coalesce(p_property_or_service, '')), 200),
    left(trim(coalesce(p_preferred_date, '')), 40),
    left(trim(coalesce(p_preferred_time, '')), 40),
    left(trim(coalesce(p_notes, '')), 1000),
    'pending_confirmation'
  )
  returning id into v_req_id;

  if not exists (
    select 1 from public.leads where agency_id = v_agency_id and lower(email) = lower(trim(p_email))
  ) then
    insert into public.leads (agency_id, name, phone, email, country, language, interest, notes)
    values (
      v_agency_id,
      left(trim(p_lead_name), 120),
      left(trim(coalesce(p_phone, '')), 50),
      left(trim(p_email), 160),
      left(trim(coalesce(p_country, '')), 80),
      left(coalesce(nullif(trim(p_language), ''), 'English'), 40),
      left(trim(coalesce(p_property_or_service, '')), 200),
      'Requested viewing: ' || left(trim(coalesce(p_preferred_date, '')), 40) || ' ' || left(trim(coalesce(p_preferred_time, '')), 40)
    );
  end if;

  return v_req_id;
end;
$$;

grant execute on function public.submit_public_viewing_request(text, text, text, text, text, text, text, text, text, text) to anon, authenticated;
