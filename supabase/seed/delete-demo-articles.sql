-- Removes the demo articles and the Demo category. Other articles are untouched.
delete from public.blog_posts where slug like 'demo-%';
delete from public.blog_categories where slug = 'demo';
