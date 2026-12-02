-- Row level security decides which rows; these grants let the app roles reach
-- the table at all. Without them every query from the app fails with
-- "permission denied for table calendars".
grant select, insert, update, delete on table public.calendars to authenticated;
grant execute on function public.gen_slug(int) to authenticated;
