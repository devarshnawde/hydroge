-- Two DEMO articles for trying out the blog (one published, one draft). Remove them with
-- supabase/seed/delete-demo-articles.sql. Safe to re-run.
insert into public.blog_categories (name, slug, description)
values ('Demo', 'demo', 'Temporary demo content — delete before launch.')
on conflict (slug) do nothing;

insert into public.blog_posts (title, slug, excerpt, content_html, category_id, status, published_at, seo_title, seo_description, author_id)
values
(
  'Demo: five ways to make every irrigation count',
  'demo-five-ways-to-make-every-irrigation-count',
  'Demo article for testing the blog. Simple habits that keep more water in the root zone through the dry months.',
  $demo$<h2>Why this matters</h2><p>This is a <strong>demo article</strong> created to test the Sarovar Hydrogel blog. Water that drains below the roots or evaporates from the surface is water the crop never uses.</p><h2>Five habits</h2><ol><li><p>Irrigate early in the morning or late in the evening.</p></li><li><p>Mulch the soil surface to cut evaporation.</p></li><li><p>Check drippers for blockages every week.</p></li><li><p>Place hydrogel in the wetting zone under each dripper.</p></li><li><p>Add organic matter to light soils every season.</p></li></ol><blockquote><p>Small changes in how water is applied often matter more than how much is applied.</p></blockquote><p>Read more in the <a href="/knowledge-centre/how-hydrogel-works/">Knowledge Centre</a>.</p>$demo$,
  (select id from public.blog_categories where slug = 'demo'),
  'published', now(),
  'Demo: five ways to make every irrigation count',
  'Demo article: simple habits that keep more irrigation water in the root zone.',
  (select id from auth.users where email = 'sarovarnutrifert@gmail.com')
),
(
  'Demo: preparing pomegranate orchards for summer (draft)',
  'demo-preparing-pomegranate-orchards-for-summer',
  'Demo draft for testing — it should NOT appear on the public blog until you publish it from /admin.',
  $demo$<h2>This is a draft</h2><p>This <em>demo draft</em> checks that unpublished articles stay private. Open it in the admin, make an edit, and press Publish to see it appear on the blog within seconds.</p><h3>Checklist before summer</h3><ul><li><p>Service the drip system and flush the laterals.</p></li><li><p>Plan the bahar and irrigation schedule.</p></li><li><p>Apply hydrogel in holes under the drippers, then irrigate.</p></li></ul>$demo$,
  (select id from public.blog_categories where slug = 'demo'),
  'draft', null, null, null,
  (select id from auth.users where email = 'sarovarnutrifert@gmail.com')
)
on conflict (slug) do nothing;
