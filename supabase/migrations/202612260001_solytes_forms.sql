create schema solytes_private;
revoke all on schema solytes_private from public;
grant usage on schema solytes_private to anon;

create table solytes_private.enquiries (
  id uuid primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 7 and 40),
  email text not null default '' check (char_length(email) <= 254),
  interest text not null check (char_length(interest) between 1 and 200),
  message text not null default '' check (char_length(message) <= 5000),
  source text not null check (char_length(source) between 1 and 500)
);
create index enquiries_created_at on solytes_private.enquiries (created_at desc);

create table solytes_private.newsletter_subscribers (
  email text primary key check (email = lower(trim(email)) and char_length(email) between 5 and 254),
  subscribed_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);
alter table solytes_private.enquiries enable row level security;
alter table solytes_private.newsletter_subscribers enable row level security;
revoke all on solytes_private.enquiries, solytes_private.newsletter_subscribers from public, anon, authenticated;
-- The Data API exposes only the two functions. Visitors cannot read, change
-- or delete rows, or provide system fields such as subscription timestamps.
grant insert (id, name, phone, email, interest, message, source)
  on solytes_private.enquiries to anon;
grant insert (email) on solytes_private.newsletter_subscribers to anon;
create policy submit_enquiry on solytes_private.enquiries for insert to anon
  with check (phone ~ '^[+0-9 ().-]{7,40}$' and length(regexp_replace(phone, '[^0-9]', '', 'g')) >= 7
    and (email = '' or email ~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$'));
create policy subscribe on solytes_private.newsletter_subscribers for insert to anon
  with check (email ~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$');

create function public.submit_enquiry(
  id uuid, name text, phone text, email text, interest text, message text, source text
) returns boolean language sql security invoker set search_path = '' as $$
  insert into solytes_private.enquiries (id, name, phone, email, interest, message, source)
    values ($1, $2, $3, $4, $5, $6, $7) on conflict do nothing;
  select true;
$$;

create function public.subscribe_newsletter(email text)
returns boolean language sql security invoker set search_path = '' as $$
  insert into solytes_private.newsletter_subscribers (email)
    values (lower(trim($1))) on conflict do nothing;
  select true;
$$;

revoke execute on function public.submit_enquiry(uuid,text,text,text,text,text,text),
  public.subscribe_newsletter(text) from public, authenticated, service_role;
grant execute on function public.submit_enquiry(uuid,text,text,text,text,text,text),
  public.subscribe_newsletter(text) to anon;
