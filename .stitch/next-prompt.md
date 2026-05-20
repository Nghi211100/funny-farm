---
page: phase-b-smoke
orientation: landscape
---
**Phase B — E2E smoke** (Stitch Phase A complete).

Verify on device / Expo Go SDK 54:

1. Landscape lock — app stays horizontal, no portrait flip on main routes
2. Guest or test login → navigate Home → Farm → Inventory → Shop
3. Side rail highlights correct tab per route
4. Backend optional: `pnpm dev:backend` + health if testing API

**If fixing UI:** pick one screen regression only; do not regenerate all 14 Stitch screens.

**Next after B:** Phase C — wire `GameHud` to `GET /player/me`, farm `plant`/`water`/`harvest`, socket `/game` for chat/trade.

**DESIGN SYSTEM (if new Stitch screen needed):**
```text
- Platform: Mobile, LANDSCAPE 844×390 (width × height), horizontal game UI only
- Orientation: landscape — side rail or top HUD (no portrait, no bottom tab bar)
- Palette: Canvas Cream (#FFF5E8), Meadow Mint (#C8E6C9), Barn Coral (#FF8A65), Storybook Ink (#4E342E)
- Style: Cozy pastel cartoon, rounded 16–20px, farm animals, soft borders
- Typography: Nunito / Baloo rounded friendly
```
