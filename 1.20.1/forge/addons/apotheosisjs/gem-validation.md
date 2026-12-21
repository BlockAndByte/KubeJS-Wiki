---
title: "Check whether an item is a gem"
topic_id: addon.apotheosisjs.gem-validation
kind: reference
addon_id: apotheosisjs
section: Addons
---

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

The single-argument `ApothGem.createRandomGem` accepts the server level. The second form also takes luck. Both returned valid gems, while `isValidGem` rejected an ordinary diamond sword. After setting one socket on the sword and adding another, the first empty socket was at index 0.
