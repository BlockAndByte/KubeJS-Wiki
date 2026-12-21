---
title: "Assign a registered rarity"
topic_id: addon.apotheosisjs.affix-rarity
kind: reference
addon_id: apotheosisjs
section: Addons
---

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

An ordinary diamond sword had a loot category and no affixes. A rarity ID from `ApothAffix.getAllRarities` resolved through `resolveRarity`. Passing the stack and that ID to `setRarity` succeeded, and `getRarity` returned the same ID.
