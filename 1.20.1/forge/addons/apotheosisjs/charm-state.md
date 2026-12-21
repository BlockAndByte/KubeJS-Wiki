---
title: "Enable and disable potion charms"
topic_id: addon.apotheosisjs.charm-state
kind: reference
addon_id: apotheosisjs
section: Addons
---

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

Both forms of `ApothEnchant.createPotionCharm` accepted `minecraft:swiftness`. Passing true as the second argument produced an enabled charm. A custom Speed charm with a duration of 200 ticks, amplifier 1 and the flag set to false started disabled. `setCharmEnabled` reversed both states, as confirmed through `isCharmEnabled`.
