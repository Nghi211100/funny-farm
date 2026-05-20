# Funny Farm — Mobile UI (Stitch)



## 1. Vision



Cozy pastel cartoon MMORPG farm game. Landscape mobile game UI wired to NestJS API + Socket.io.



**Stitch Project ID:** `16080963289281575494`



## 2. Device



**LANDSCAPE** — 844×390 (width × height). All screens horizontal game UI.



## 3. Sitemap (14/14)



- [x] splash — `190118e3`, RN `app/index.tsx`

- [x] login — `cce593ac`, RN `(auth)/login.tsx`

- [x] register — `1b97b007`, RN `(auth)/register.tsx`

- [x] home — `1baa179e`, RN `(main)/home.tsx`

- [x] farm — `c559cf08`, RN `(main)/farm.tsx`

- [x] inventory — `70a349fb`, RN `(main)/inventory.tsx` (master-detail)

- [x] shop — `cced9147`, RN `(main)/shop.tsx` (carousel + daily deal)

- [x] friends — `9b0484fa`, RN `(main)/friends.tsx` (split view)

- [x] guild — `d2f73c1a`, RN `(main)/guild.tsx`

- [x] trade — `600d795a`, RN `(main)/trade.tsx` (2-column offers)

- [x] chat — `5cf34959`, RN `(main)/chat.tsx` (chat + farm peek)

- [x] profile — `338449e2`, RN `(main)/profile.tsx`

- [x] leaderboard — `c1508897`, RN `(main)/leaderboard.tsx` (podium)

- [x] settings — `043ea4be`, RN `(main)/settings.tsx`



Design assets: `.stitch/designs/{page}.html` + `.png`



## 4. Roadmap



1. **Phase B** — Guest login → farm smoke, landscape lock verify

2. **Phase C** — Wire GameHud `/player/me`, farm plant/water/harvest, socket chat/trade

3. **Phase D** — Skia farm renderer (landscape grid)



## 5. Creative Freedom



- Seasonal event banner on home

- Co-op raid placeholder (future)



## 6. RN infrastructure



- [x] `app.json` orientation landscape

- [x] SideRail + MainShell + GameHud

- [x] MasterDetailLayout shared component

- [x] All main routes polished landscape UI


