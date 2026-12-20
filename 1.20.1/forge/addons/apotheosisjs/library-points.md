---
title: "Read and set enchantment library points"
topic_id: addon.apotheosisjs.library-points
kind: reference
addon_id: apotheosisjs
section: Addons
---

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

The tested setup included Patchouli and a separate mapping resource for ApotheosisJS 1.0.0. These results apply to that configuration.

Depositing a Sharpness III enchanted book through `ApothEnchant.depositBook` raised the Sharpness balance from zero to four points. The maximum level was three. Calling `setLibraryPoints` with the level, library position, enchantment ID, 12 points and maximum level 4 changed both readings. The map returned by `getLibraryAllPoints` also reported 12.
