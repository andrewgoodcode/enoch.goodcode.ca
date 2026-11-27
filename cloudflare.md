# Cloudflare fronting for enoch.goodcode.ca

Status: NOT APPLIED. This file documents the configuration to apply in the
Cloudflare dashboard when the site is fronted with Cloudflare. No DNS record
has been changed, and no header has been set, by the site build. GitHub Pages
does not support _headers files, so these headers must be set in Cloudflare.

## Security headers to set (Cloudflare Transform Rules, modify response header)

Apply to all paths on enoch.goodcode.ca:

- Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  (only after confirming HTTPS works on every path, including the apex)
- Content-Security-Policy: default-src 'self'; script-src 'self'
  https://www.googletagmanager.com; style-src 'self'
  https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com;
  img-src 'self' data:; connect-src 'self' https://app.kit.com
  https://www.google-analytics.com; form-action 'self' https://app.kit.com
  mailto:; frame-ancestors 'none'; base-uri 'self'
  (tighten after testing: the Kit form posts to app.kit.com, analytics loads
  from googletagmanager.com, fonts load from Google)
- X-Content-Type-Options: nosniff
- X-Frame-Options: DENY
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), microphone=(), geolocation=()

Note: the Content-Security-Policy above must be tested against the live site
before it is enforced, because a wrong directive will break the Kit form,
analytics, or fonts. Test in report-only mode first.

## Cache

GitHub Pages currently sends Cache-Control: max-age=600. When Cloudflare is
in front, set a Browser Cache TTL that matches how often the site changes,
and purge the cache on every deploy.

## Open gap: www.enoch.goodcode.ca

www.enoch.goodcode.ca currently does not resolve (NXDOMAIN). It needs a
decision, not an invented record:

- Option 1: add a DNS record for www and a Cloudflare redirect rule from
  www.enoch.goodcode.ca to https://enoch.goodcode.ca/, or
- Option 2: document www as intentionally unsupported.

Do not add a www record until that decision is made. This gap is still open.
