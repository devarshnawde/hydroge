-- Removes the Knowledge Centre copies from the blog (the Knowledge Centre pages themselves stay).
delete from public.blog_posts where category_id = (select id from public.blog_categories where slug = 'hydrogel-science');
delete from public.blog_categories where slug = 'hydrogel-science';
