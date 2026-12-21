---
title: "Read and set enchantment library points"
topic_id: addon.apotheosisjs.library-points
kind: reference
addon_id: apotheosisjs
section: Addons
---

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

Depositing a Sharpness III enchanted book through `ApothEnchant.depositBook` raised the Sharpness balance from zero to four points. The maximum level was three. Calling `setLibraryPoints` with the level, library position, enchantment ID, 12 points and maximum level 4 changed both readings. The map returned by `getLibraryAllPoints` also reported 12.
