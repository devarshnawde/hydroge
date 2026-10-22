# Data contract
- `blog_admins(user_id)` — membership = admin. Managed only via SQL editor.
- `blog_categories(id, name, slug unique, description)` — public read; admin write.
- `blog_posts(id, title, slug unique, excerpt, content_html, cover_image_url, cover_image_alt,
  category_id, status draft|published, published_at, seo_title, seo_description, author_id,
  created_at, updated_at)` — public read only when published and `published_at <= now()`; admin all.
- Storage bucket `blog-images` — public object URLs; upload/update/delete admin only; 5 MB;
  image/jpeg, image/png, image/webp, image/gif.
