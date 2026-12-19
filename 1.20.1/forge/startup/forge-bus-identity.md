---
title: "Distinguish the two Forge event buses"
topic_id: core.startup.forge-bus-identity
kind: reference
folders:
  - startup_scripts
---

`ForgeEvents.eventBus()` and `ForgeModEvents.eventBus()` returned separate bus instances during startup. Use `ForgeEvents` for gameplay events and `ForgeModEvents` for mod lifecycle callbacks.

## Issues

Calling the legacy `onForgeEvent()` inside `StartupEvents.postInit` stopped the dedicated server during startup. Register gameplay listeners with `ForgeEvents.onEvent()` in a startup script.
