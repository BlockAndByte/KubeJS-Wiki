---
title: "Observe the socket count"
topic_id: addon.apotheosisjs.socket-count
kind: reference
addon_id: apotheosisjs
section: Addons
---

The Forge check used Patchouli and a separate mapping resource on the Java classpath. The stock ApotheosisJS 1.0.0 file failed at startup in this setup.

Requires [ApotheosisJS 1.0.0](https://www.curseforge.com/minecraft/mc-mods/apotheosisjs/files/10299451).

## What it does

The socket count on a diamond hoe changed from zero to two. The filtered `ApothEvents.getItemSockets` callbacks ran in both startup and server scripts. This check read the socket count directly and did not insert a gem.
