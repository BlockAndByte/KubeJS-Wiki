---
title: "Adjust player sanity"
topic_id: addon.kubejs-sanity.sanity-level
kind: reference
addon_id: kubejs-sanity
section: Addons
---

Requires [KubeJS Sanity 1.2.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-sanity/files/7859038).

## What it does

`SanityHelper.clampSanity` returned 0 for −3, kept 54 and returned 100 for 102. Setting player sanity to 45, adding 12 and removing 7 left 50. The passive increase accepted 2. Reading back both original settings confirmed that they were restored.
