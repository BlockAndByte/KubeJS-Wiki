---
title: "Tactical JS"
topic_id: addon.tactical-js.overview
kind: addon
addon_id: tactical-js
section: Addons
---

Tactical JS 1.1.0 beta for Minecraft 1.20.1 Forge.

[Modrinth](https://modrinth.com/mod/tactical-js/version/5il5XGKL) · [Source](https://github.com/CHJWOS/TacticalJS)

## Choosing an event

When upgrading from 1.0.0, change `TacticalJSEvents` to `TJSServerEvents`. The startup events `meleeIndexLoad`, `throwableIndexLoad` and `consumableIndexLoad` fired as their entries loaded.

Use `TJSServerEvents.meleeAttack` and `TJSServerEvents.throwableThrow` in server scripts to observe combat. In controlled item calls, the melee event reported combo 3 and an empty target list. The throw event exposed the player, item and world.

## Issues

> Both combat events fire, but 1.1.0 beta rejects `event.cancelAttack()` on a melee attack and `event.cancel()` on a throw. KubeJS reports `Event returned result when it's not cancellable`. Avoid these calls when writing listeners.

## Examples

- [Detect melee index loading](melee.md)
