---
title: "Observe the socket count"
topic_id: addon.apotheosisjs.socket-count
kind: reference
addon_id: apotheosisjs
section: Addons
---

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

The tested setup included Patchouli and a separate mapping resource for ApotheosisJS 1.0.0. These results apply to that configuration.

The socket count on a diamond hoe changed from zero to two. The filtered `ApothEvents.getItemSockets` callbacks ran in both startup and server scripts. This check read the socket count directly and did not insert a gem.
