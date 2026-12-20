---
title: "Check glyph and familiar unlocks"
topic_id: addon.arsjs.glyph-progress
kind: reference
addon_id: arsjs
section: Addons
---

Requires [ArsJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/arsjs/files/10273729).

## What it does

After unlocking the Dispel glyph, both `ArsMana.hasGlyph` and the known glyph list reported it. Forgetting it removed access. Unlocking all glyphs restored access.

For the Starbuncle familiar, use `ownsFamiliar` to check ownership. Unlocking it added one list entry, but the list did not contain the exact ID passed to `unlockFamiliar`.
