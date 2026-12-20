---
title: "Choose a side for power callbacks"
topic_id: addon.originjs.power-callbacks
kind: reference
addon_id: originjs
section: Addons
---

Requires [OriginJS 1.20.1-2.2](https://www.curseforge.com/minecraft/mc-mods/originjs/files/8031556).

## What it does

The server received all nine `OriginEvents` action and condition event types when the corresponding power methods ran. The client received all four actions and the entity, two-entity and item conditions. The client block and damage condition listeners did not fire in this check. Each observed event reached both an unfiltered listener and one filtered by the configured ID. This check invoked the power methods directly.

## Choose the script folder

Register `OriginEvents.OriginBlockCondition` and `OriginEvents.OriginDamageCondition` in `kubejs/server_scripts/`. Both the ordinary and filtered forms run on the server.
