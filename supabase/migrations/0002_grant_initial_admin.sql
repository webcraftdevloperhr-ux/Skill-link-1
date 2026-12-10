-- Grant the initial SiteMarket administrator role to the supplied Auth user.
-- This only inserts a role if that UUID already exists in auth.users.
insert into public.user_roles (user_id, role)
select id, 'admin'::public.app_role
from auth.users
where id = '47b5bb94-1dab-46b2-be03-49f67a229fd8'::uuid
on conflict (user_id, role) do nothing;
