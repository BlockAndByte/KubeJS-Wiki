---
title: "Check a ring slot after removal"
topic_id: addon.kubejs-curios.slot-state
kind: reference
addon_id: kubejs-curios
section: Addons
---

Requires [KubeJSCurios 2.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-curios/files/10380819).

## What it does

The test added a ring slot to players and tagged `minecraft:emerald` as a valid ring. Setting slot 0 through the Curios inventory handler put the emerald in that slot. Replacing it with an empty stack cleared it. The change listener fired. This direct update did not confirm the separate equip or unequip listeners.
