# Security Headers & CSP Baseline — Cipher (Task A6.3)

## 1. Environment Separation & Hosting Limitation
- **Production static hosting config:** Defined in `public/_headers` (Cloudflare Pages format, copied automatically into `dist/_headers` during `pnpm run build`).
- **Local development config:** Defined in `vite.config.ts` (`server.headers`) without `Strict-Transport-Security` (never emit HSTS on local HTTP) and without restricting Vite HMR inline dev preamble.
- **Verification limitation:** No production hosting environment is provisioned yet (`RECOMMENDED_STACK.md` proposes Cloudflare Pages, pending Phase B / PO approval). Therefore, **production HTTP response headers have NOT been live-verified on a deployed domain yet** and must be verified immediately upon first staging/production deploy.

## 2. Production Directives Rationale (`public/_headers`)
| Header / Directive | Value | Grounded Rationale |
|---|---|---|
| `default-src` | `'self'` | Default deny for all unlisted resource types. |
| `script-src` | `'self'` | Production Vite bundle serves ES modules from `'self'`. No `'unsafe-inline'`, no `'unsafe-eval'`. |
| `style-src` | `'self' https://fonts.googleapis.com` | Allows bundled Tailwind CSS and Google Fonts stylesheet declared in `index.html`. Blocks inline `<style>` tag injection. |
| `style-src-attr` | `'unsafe-inline'` | Scoped **only** to HTML `style="..."` attributes required by dynamic React coordinates/progress bars (`EvidenceBoard`, `BoardEvidenceCard`, `DocumentViewerModal`, `CommandBar`, `MissionPanel`). |
| `font-src` | `'self' https://fonts.gstatic.com` | Serves Google Fonts WOFF2 (`Be Vietnam Pro`, `Lora`, `JetBrains Mono`). |
| `img-src` | `'self' data: https:` | Supports local images and future Phase B HTTPS signed asset URLs (`DEC-003`). **Phase B action:** tighten `https:` to the exact approved storage origin(s). |
| `connect-src` | `'self'` | No external APIs in current frontend base. **Phase B action:** add the exact Supabase API origin. |
| `object-src` / `base-uri` / `form-action` | `'none'` / `'self'` / `'self'` | Prevents Flash/plugin execution, `<base>` hijacking, and cross-origin form exfiltration. |
| `frame-ancestors` + `X-Frame-Options` | `'none'` + `DENY` | Prevents clickjacking across modern and legacy browsers. |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` | Enforces HTTPS on production hosting only. |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing. |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Prevents leaking full paths/query strings (e.g., signed URLs or session routes) to third-party origins. |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()` | Disables unused sensitive browser APIs. |
