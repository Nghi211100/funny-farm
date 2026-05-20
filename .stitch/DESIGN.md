# Design System: Funny Farm

## 0. Orientation (REQUIRED)

**Toàn bộ app = landscape (màn hình ngang).**

| Spec | Value |
|------|--------|
| Stitch canvas | **844 × 390** (width × height) |
| Expo | `orientation: landscape` |
| Farm playfield | Chiếm phần lớn chiều ngang; HUD trên hoặc cạnh |
| Navigation | **Side rail** (trái/phải) hoặc **top bar** — không dùng bottom tab kiểu portrait |

Auth screens: form trong card ~40% width, minh họa đồng quê phần còn lại.

---

## 1. Visual Theme & Atmosphere

Cozy pastel cartoon mobile farm MMORPG. Playful, rounded, warm — storybook meadow at golden hour. Balanced density (5/10). Spring motion on buttons and plot tiles. Soft illustrated depth, no harsh shadows.

---

## 2. Color Palette & Roles

- **Canvas Cream** (#FFF5E8) — App background
- **Meadow Mint** (#C8E6C9) — Plots, success, nature
- **Sky Pastel** (#B3E5FC) — Headers, water motifs
- **Soil Brown** (#A1887F) — Plot borders, chrome
- **Barn Coral** (#FF8A65) — Primary CTA, harvest, active nav
- **Sprout Green** (#81C784) — Secondary actions, growth
- **Sunshine Gold** (#FFD54F) — Coins, rewards, limited offers
- **Storybook Ink** (#4E342E) — Primary text
- **Hay Muted** (#8D6E63) — Captions
- **Cloud Card** (#FFFFFF) — Cards, 2px peach border (#FFCCBC)

Max accent saturation under 80%. No neon purple/blue AI aesthetic.

---

## 3. Typography Rules

- **Display:** Nunito / Baloo 2 — weight 800 titles
- **Body:** Nunito 16px, leading 1.5
- **Labels:** Nunito SemiBold 12px — coins, plot index
- **Banned:** Inter, generic corporate sans

---

## 4. Component Stylings

* **Buttons:** 20px radius, 2px border, press scale 0.97. Primary = Barn Coral.
* **Cards:** White, peach border, 16–20px radius, soft cartoon shadow.
* **Plot tiles:** Meadow Mint active, gray locked, icon center, index badge.
* **Side rail nav:** 5–6 icons dọc, active = Barn Coral, labels optional compact.
* **Top HUD (farm):** Coins, gems, energy — horizontal strip, không che playfield.
* **Inputs:** White, 2px border, 16px radius, min height 44px.

---

## 5. Layout Principles (LANDSCAPE)

- Canvas **844×390** for Stitch generation.
- **Farm screen:** Grid 4×2 hoặc 5×2 plots (rộng hơn portrait 3×3); toolbar/HUD trên cùng hoặc rail trái.
- **Shop / inventory:** Master-detail ngang (list trái, detail phải) hoặc slide-over panel.
- **Chat:** Narrow column trái/phải (~30% width), farm/chat split.
- Safe areas: notch trái/phải trên điện thoại ngang.

---

## 6. Motion & Interaction

Spring: stiffness 120, damping 18. Plot ready: gentle pulse. Harvest: scale pop. List: staggered fade-up. Animate transform/opacity only.

---

## 7. Stitch generation block (copy into every prompt)

```text
DESIGN SYSTEM (REQUIRED):
- Platform: Mobile, LANDSCAPE 844×390 (width × height), horizontal game UI only
- Orientation: landscape — wide playfield, side rail or top HUD (no portrait, no bottom phone-tab bar)
- Palette: Canvas Cream (#FFF5E8), Meadow Mint (#C8E6C9), Barn Coral (#FF8A65), Storybook Ink (#4E342E)
- Style: Cozy pastel cartoon, rounded 16–20px, farm animals, soft borders, no photorealism
- Typography: Nunito / Baloo rounded friendly
- Mood: Wholesome MMORPG farm, humorous mascots
```

---

## 8. Anti-Patterns (Banned)

- Portrait layouts, tall single-column phone mockups
- Bottom navigation bar kiểu Instagram portrait
- Dark mode default, neon gradients, photorealistic UI
- Touch targets under 44px
- Generic names — use "Farmer Luna", "Barn Buddy"
