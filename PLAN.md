# Funny Farm — Master Plan (v3)

> Handoff cho agent mới. **Ưu tiên Stitch trước.** Game **màn hình ngang (landscape)**.

**Project root:** `D:\Git-Repositories\funny-farm`  
**Không sửa:** `D:\Git-Repositories\your-style`

---

## 0. Quy tắc bắt buộc

1. **Stitch MCP:** Kiểm tra `user-stitch` trước mọi UI. Không kết nối → **STOP**.
2. **Stitch loop:** Skills `stitch-loop`, `stitch-design`, `taste-design` (đường dẫn trong `skills-cursor`).
3. **Orientation:** Toàn app game = **landscape**. Mọi prompt Stitch phải ghi **landscape 844×390** (rộng × cao). Không generate portrait.
4. **Server authority:** Coin, inventory, crop timer — chỉ backend.
5. **Monorepo:** `pnpm`. Commit chỉ khi user yêu cầu.

---

## 1. Stack & orientation

| Layer | Tech |
|-------|------|
| Mobile | Expo SDK 54, React 19.1, RN 0.81.5, Expo Router 6, Reanimated 4, Skia 2.2 |
| Orientation | **`landscape`** (`app.json`); farm = full-width playfield |
| Backend | NestJS, Prisma, PostgreSQL, Redis, Socket.io `/game` |
| Infra dev | Postgres + Redis trên **host** (không bắt buộc Docker DB) |
| UI | Stitch + `.stitch/DESIGN.md` |

**Layout game (landscape):**
- Playfield farm chiếm ~70% chiều ngang (trái/phải).
- **Side rail** hoặc **top HUD** thay bottom tab dày (bottom nav portrait không phù hợp ngang).
- Auth (login/register): panel giữa hoặc split (form trái, minh họa phải).

**Expo Go:** SDK 54.

---

## 2. Trạng thái: Đã làm vs Chưa làm

### ✅ Đã có

- Monorepo, backend modules, farm engine, realtime, anti-cheat nền
- Mobile 14 routes + api/socket + SDK 54 / React 19
- Stitch project, `DESIGN.md`, splash (**portrait cũ** — cần **regenerate landscape**)
- Placeholder assets, `expo-doctor` pass

### ❌ Ưu tiên làm (theo phase bên dưới)

| # | Hạng mục |
|---|----------|
| 1 | **Stitch 14 màn landscape** (login → settings); regen splash landscape |
| 2 | RN layout ngang: lock orientation, side HUD, farm wide grid |
| 3 | Wire API/socket (plant, water, trade, chat, …) |
| 4 | Skia engine landscape |
| 5 | Assets thật, APK, OAuth, admin |

---

## 3. Chạy dự án

### Backend (host DB)

```powershell
cd D:\Git-Repositories\funny-farm
pnpm install
# apps\backend\.env → DATABASE_URL, REDIS_URL, JWT_SECRET
pnpm prisma:generate
pnpm prisma:migrate
cd apps\backend; npx ts-node prisma\seed.ts; cd ..\..
pnpm dev:backend
```

### Mobile

```powershell
# apps\mobile\.env → 10.0.2.2 hoặc IP LAN
pnpm dev:mobile
# npx expo start -c
```

Backend chỉ cần khi test login/farm sau khi có UI; **Phase A Stitch có thể chỉ cần Expo + Stitch**, API khi wire màn.

---

## 4. Phase plan — **Stitch trước**

### Phase A — Stitch UI loop (LANDSCAPE) ⏱ **ƯU TIÊN #1**

**Mục tiêu:** 14 màn design + implement RN landscape, cohesive theo `DESIGN.md`.

**Baton:** `.stitch/next-prompt.md` (bắt đầu: **login landscape**)

**Stitch prompt template (mọi màn):**

```text
Platform: Mobile, LANDSCAPE 844×390 (width × height), horizontal game UI
Orientation: landscape only — wide farm playfield, no portrait layout
[copy palette + style from DESIGN.md section 7]
```

| # | Screen | Route | Ghi chú landscape |
|---|--------|-------|-------------------|
| 0 | Splash | `app/index.tsx` | **Regenerate** (bản cũ portrait) |
| 1 | Login | `(auth)/login` | Split hoặc centered card |
| 2 | Register | `(auth)/register` | Giống login |
| 3 | Home | `(main)/home` | Hub + side rail |
| 4 | **Farm** | `(main)/farm` | **Hero screen** — grid rộng, HUD coins/energy |
| 5 | Inventory | `(main)/inventory` | Panel phải hoặc overlay |
| 6 | Shop | `(main)/shop` | Carousel ngang |
| 7 | Friends | `(main)/friends` | List + avatar row |
| 8 | Guild | `(main)/guild` | |
| 9 | Trade | `(main)/trade` | 2 cột offer |
| 10 | Chat | `(main)/chat` | Chat dock + farm peek |
| 11 | Profile | `(main)/profile` | |
| 12 | Leaderboard | `(main)/leaderboard` | Bảng ngang |
| 13 | Settings | `(main)/settings` | |

**Mỗi vòng stitch-loop:**
1. Đọc `DESIGN.md` + `next-prompt.md`
2. Stitch MCP `generate_screen_from_text` (**landscape 844×390**)
3. Lưu metadata `.stitch/`
4. Implement / refactor screen RN (`ScreenShell`, side nav)
5. Cập nhật `next-prompt.md` → màn kế

**Code app (song song từng màn):**
- [ ] `app.json` → `"orientation": "landscape"`
- [ ] Thay `BottomNav` → **SideRail** / top HUD (icons: Home, Farm, Shop, Social, More)
- [ ] `ScreenShell` safe area landscape (notch trái/phải)

**Done khi:** 14 màn Stitch + RN landscape; splash mới ngang; navigate được giữa hub/farm.

---

### Phase B — E2E smoke (sau khi có UI auth + farm shell)

- [ ] Backend health (nếu test API)
- [ ] Expo Go SDK 54, landscape lock
- [ ] Guest login → farm shell (API có thể stub UI trước)

**Done khi:** Không crash orientation; auth flow mở được farm screen.

---

### Phase C — Mobile ↔ API/Socket

| Feature | API / Socket |
|---------|--------------|
| Plant / water / harvest / unlock | `/farm/*` |
| Inventory, shop | REST |
| Friends, visit | REST |
| Chat, trade, guild, presence | Socket `/game` |

Farm screen landscape: tương tác plot trên playfield, HUD không che grid.

**Done khi:** Full loop plant → harvest → shop trên UI ngang.

---

### Phase D — Skia farm renderer (landscape)

- `src/engine/` — grid rộng, camera pan optional, 60fps
- State từ server; `farm:update` socket

---

### Phase E — Auth prod, admin, assets, APK

- Google OAuth, admin guards
- Icon/splash landscape assets
- EAS → `FunnyFarm.apk`

---

### Phase F — Hardening

- Anti-cheat audit, README landscape notes

---

## 5. Out of scope (v1)

Guild war, auction, season pass, pets, NPC AI, microservices — `ARCHITECTURE.md` only.

---

## 6. Files quan trọng

| File | Mục đích |
|------|----------|
| `PLAN.md` | Plan này |
| `.stitch/DESIGN.md` | Design system **landscape** |
| `.stitch/next-prompt.md` | Baton Stitch |
| `apps/mobile/app.json` | `orientation: landscape` |
| `apps/mobile/src/components/BottomNav.tsx` | → refactor SideRail |

---

## 7. Prompt cho agent mới

```text
Funny Farm @ D:\Git-Repositories\funny-farm
Đọc PLAN.md (v3), .stitch/DESIGN.md, .stitch/next-prompt.md.

ƯU TIÊN: Phase A — Stitch loop, TẤT CẢ màn LANDSCAPE 844×390.
Game màn hình ngang; farm = playfield rộng; side rail thay bottom nav portrait.
Stitch MCP bắt buộc. Regen splash landscape trước hoặc cùng login.

Sau Phase A → B (smoke) → C (wire API) → D (Skia).
DB/Redis trên host. Expo SDK 54.

Báo cáo: màn Stitch done, files RN, blocked MCP.
```

---

## 8. Acceptance criteria (v1)

- [ ] App **khóa landscape** trên thiết bị
- [ ] 14 màn Stitch-aligned **ngang**
- [ ] Farm playfield + HUD usable ngang
- [ ] Auth + farm loop + realtime
- [ ] APK preview
- [ ] Không secret trong git
