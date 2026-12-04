import type { APIRoute } from 'astro';
import { SITE_URL, BASE_PATH, BRAND, STORE } from '../config/site';

export const prerender = true;

const ORIGIN = `${SITE_URL}${BASE_PATH}`;

const body = `# ${BRAND.name}

> ${BRAND.name} is a mobile app (iOS and Android) that turns a prompt, a photo, or a reel link into ready-to-post short-form content for TikTok, Instagram and YouTube — faceless reels, UGC-style ads, swipe carousels, cinematic shorts, a consistent AI character, and face-in-scene cameos.

## Key facts
- App Store name: ${BRAND.appName}
- Platforms: iOS (App Store) and Android (Google Play)
- App Store listing: ${STORE.appStoreUrl}
- Google Play listing: ${STORE.playStoreUrl}
- What it does: generates short-form video and image-carousel content from a text prompt, a photo, or a reference reel link, with a storyboard review step before rendering
- Core features: Remake a hit (recreate a reel's structure with your own product), Short video ad, Creator testimonial (UGC-style), Swipe post (carousel), Cinematic short, Swap into your video, AI character (consistent persona across videos), Cameo (put a real photo into a generated scene), daily hooks (10 fresh ideas every morning), save-to-phone export with a guided hand-off for posting to TikTok, Instagram or YouTube yourself
- Pricing: free to download; generating content consumes credits, available through a weekly, monthly or yearly subscription or one-time credit packs. US App Store prices checked 2026-11-26: Pro Weekly $7.99, Pro Monthly $19.99, Pro Yearly $79.99; credit packs of 13, 30, 75 and 150 credits at $6.99, $14.99, $34.99 and $69.99. There is no free credit allowance. Prices vary by country and can change; see the store listing
- Languages: English, German, French, Spanish, Italian, Portuguese, Turkish, Japanese, Korean, Arabic, Hindi
- Developer: ${BRAND.developerName} (App Store seller) · Mirrket (Google Play developer)

## Pages
- Home (all languages): ${ORIGIN}/ (English), ${ORIGIN}/de/, ${ORIGIN}/fr/, ${ORIGIN}/es/, ${ORIGIN}/it/, ${ORIGIN}/pt/, ${ORIGIN}/tr/, ${ORIGIN}/ja/, ${ORIGIN}/ko/, ${ORIGIN}/ar/, ${ORIGIN}/hi/
- Privacy Policy: ${ORIGIN}/privacy/
- Terms of Use: ${ORIGIN}/terms/
- Support (FAQ, contact): ${ORIGIN}/support/
- Delete account and data: ${ORIGIN}/delete-account/
- Topic guides (English):
  - Faceless video generator: ${ORIGIN}/faceless-video-generator/
  - Faceless Reels maker: ${ORIGIN}/faceless-reels-maker/
  - UGC ad maker: ${ORIGIN}/ugc-ad-maker/
  - AI video ad generator for small business: ${ORIGIN}/ai-video-ad-generator-for-small-business/
  - Photo-to-video AI: ${ORIGIN}/photo-to-video-ai/
  - AI carousel maker: ${ORIGIN}/ai-carousel-maker/
  - TikTok hook ideas generator: ${ORIGIN}/tiktok-hook-ideas-generator/
  - AI character video: ${ORIGIN}/ai-character-video/
- Best AI video generator apps for iPhone (2026 comparison, English, App Store data dated): ${ORIGIN}/best-ai-video-generator-apps-iphone/

## Common questions
- What is ${BRAND.name}? A mobile app (iOS and Android) that turns a prompt, a photo, or a reel link into ready-to-post short-form content across eight ways to create, plus daily hook ideas and an export you can post to TikTok, Instagram or YouTube yourself.
- Is it free? Free to download, but generating content uses credits that come from a paid subscription (weekly, monthly or yearly) or one-time credit packs; new users start with no credits.
- Does it require showing your face? No — most features generate faceless content; Cameo and the AI character feature let you appear from a single consented photo if you choose to.

## Contact
- Support: ${BRAND.supportEmail}
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
