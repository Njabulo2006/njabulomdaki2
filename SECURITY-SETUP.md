# The Mdaki Journal: security hardening package

Prepared 30 December 2026. This is a static HTML website. It has no server-side owner login, private database, or authenticated publishing system yet. The old `admin.html` dashboard preview has deliberately been removed from the deployable package because it was not a real login. A local-only backup was saved separately as `/mnt/data/njabulo_admin_preview_local_only.html`; do not upload it.

## 1. Upload these files

Upload the contents of this package into the **root** of the existing website repository, keeping folders intact. Important new files: `_headers`, `robots.txt`, `.well-known/security.txt`, `security-policy.html`, and this guide. Keep `assets/` intact. Do not upload the old `admin.html` file from an older copy. Delete `admin.html` from the GitHub repository if it is already there.

The existing `index.html` has received security meta-policy tags, but its visible design/content has not intentionally been redesigned. The policy hashes are tied to its current inline scripts. If you edit those inline scripts later, regenerate the CSP hashes or the browser may block the scripts.

## 2. Hosting difference: important

- **GitHub Pages directly:** GitHub Pages does not read `_headers`. The Content Security Policy meta tag is included in the HTML as a fallback, but meta tags cannot provide every HTTP security header (for example `frame-ancestors` and HSTS).
- **Cloudflare Pages or Netlify:** `_headers` is recognised by these static hosting platforms. Deploy it at the published output root. Confirm headers using browser developer tools or an external security-header checker.
- **GitHub Pages behind Cloudflare proxy:** `_headers` is not automatically applied by GitHub Pages. Configure Cloudflare response-header Transform Rules (or a Worker) for the custom domain instead. Do not switch DNS proxy settings blindly; verify the domain still resolves to the intended GitHub Pages origin and HTTPS works.

## 3. Secure the GitHub account first

1. Open GitHub → profile picture → Settings → Password and authentication.
2. Enable 2FA. Prefer an authenticator app or passkey/security key; keep recovery codes offline in a safe place. Add a second recovery method.
3. Review Settings → SSH and GPG keys, Applications, and Sessions. Remove anything you do not recognise.
4. Use a unique password stored in a password manager. Never share it or send it in chat.
5. Turn on email security alerts and review unfamiliar login notifications.

## 4. Protect the repository

1. Set the repository to **Private** only if your publishing/hosting arrangement supports it. GitHub Pages plan and repository visibility rules vary; do not assume private repo means private website. Public website files remain public.
2. In repository Settings → Branches, protect the deployment branch (usually `main`): require pull requests where practical, prevent force pushes, and restrict deletion. If you are the only maintainer, at minimum enable branch protection/rulesets and avoid direct edits from unknown devices.
3. Enable Dependabot alerts/security updates and secret scanning/push protection if available for the repository/plan.
4. Review repository collaborators, deploy keys, GitHub Apps and Actions permissions. Remove unknown collaborators/tokens. Give Actions only read permissions unless write access is required.
5. Never commit passwords, API private keys, database service-role keys, recovery codes, or `.env` files. If a secret was ever committed, revoke/rotate it; deleting the text from the latest commit is not enough.

## 5. Web3Forms and contact forms

The current contact form submits to Web3Forms. Its access key is visible in the browser by design for a static form; treat it as a public form identifier, not as a private password. In the Web3Forms dashboard, verify the allowed domain/site restriction if offered, enable CAPTCHA/spam protection, set sensible email filtering, and rotate the key if spam abuse occurs. Never place a mailbox password or other secret in HTML. Do not ask visitors to submit ID numbers, banking details, passwords, or sensitive documents through the public form.

## 6. What is and is not protected yet

- The CSP and response headers reduce some browser-side attack paths; they do not stop every attack.
- `robots.txt` and `noindex` are not access controls. A public file remains accessible if its URL is known.
- The removed admin preview was never a secure login. Do not add a password field to static HTML and call it authentication.
- There is no live owner-only publishing, visitor account system, private file storage, comments database, or admin API in this static build. Build those later with a proper authentication provider, server-side authorization, database Row Level Security, input validation, rate limits and audit logs.
- Public text, HTML, images and diagrams can be copied or screenshotted. Copyright notices, source attribution, dated releases, backups and monitoring help establish ownership and detect misuse, but cannot make public content uncopyable.

## 7. Before calling the site hardened

After deployment, test: homepage, journal pages, fonts, images, contact form, CV request form, mobile navigation, browser console, and response headers. If any legitimate feature is blocked by CSP, adjust the policy deliberately rather than disabling CSP entirely. Check the public site over HTTPS and make sure HTTP redirects to HTTPS.
