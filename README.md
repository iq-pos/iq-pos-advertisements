# IQ POS website

The public website at iqpos.in. React, Vite, TypeScript and Tailwind CSS. The pages are built as static HTML, and the enquiry form posts to the IQ POS backend.

## Run locally

Needs Node.js 22.12 or newer.

```powershell
npm install
npm run dev
```

Open http://localhost:5173. The form posts to `http://localhost:5000`, so start the backend too if you want to test it. To use another address, copy `.env.example` to `.env.local` and change `VITE_API_URL`.

To check the finished site:

```powershell
npm run build
npm run preview
```

## Where to change things

| What | File |
|---|---|
| Prices, plans, "Hardware not included", "Taxes extra" | `src/config/pricing.ts` |
| Phone, email, address | `src/config/site.ts` |
| Questions and answers | `src/config/faq.ts` |
| Photos in the "In use" section | `src/config/photos.ts` and `IMAGE_PROMPTS.md` |
| Colours and fonts | `src/styles/index.css` |
| Privacy policy | `src/pages/Privacy.tsx` |

### Screenshots

The originals live in `reference/`, which stays on your computer and is not in git. Put the new file there, check its crop values in `scripts/images.mjs`, then run:

```powershell
npm run images
```

Dine In, Delivery, Retail and Smart Ordering still use drawings. When you have screenshots, add them to `scripts/images.mjs` and `src/components/Screenshot.tsx`, then use them in `src/sections/Modules.tsx`.

## Before going live

1. Fill in the contact details in `src/config/site.ts`. The build lists anything missing.
2. Have the privacy policy checked, and add how long you keep enquiries.
3. Deploy the backend first. Its README covers the enquiries table (migration), the environment values and the deployment.

## Deploy to Vercel

1. Push this folder to its own GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. `vercel.json` already holds the build settings.
3. Deploy. `VITE_API_URL` defaults to `https://admin.iqpos.in`. To change it, set it in **Settings > Environment Variables** and deploy again.
4. In **Settings > Domains**, add `iqpos.in` and `www.iqpos.in`. Make `iqpos.in` the main domain and let `www` redirect to it.

Preview deployments have their own address, and the backend refuses enquiries from it. To test the form there, add that exact address to `ENQUIRY_PREVIEW_ORIGINS` in the backend `.env` and restart the backend.

## GoDaddy DNS

Vercel shows the exact values to use after you add the domains. Use those values if they differ from the usual ones below.

| Type | Name | Value | What to do |
|---|---|---|---|
| A | `@` | `76.76.21.21` | Replace the current `@` records, and turn off GoDaddy domain forwarding |
| CNAME | `www` | `cname.vercel-dns.com` | Replace the current `www` record |
| A | `admin` | No change | **Leave it as it is.** The backend runs there |

Also leave `smart-ordering`, MX and TXT records as they are. They run phone ordering and email.

DNS changes can take a few hours to reach everyone. Vercel sets up HTTPS once it sees them.

## After going live

1. Send a test enquiry from https://iqpos.in.
2. Check that it appears at https://admin.iqpos.in/superadmin/enquiries, then mark it as lost.
3. Add the site to Google Search Console and submit `https://iqpos.in/sitemap.xml`.
