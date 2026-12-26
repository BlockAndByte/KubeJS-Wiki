---
title: "Check an item’s energy capacity"
topic_id: addon.modifyjs.check-an-item-s-energy-capacity
kind: guide
addon_id: modifyjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.modifyjs.check-an-item-s-energy-capacity.example1
---

Requires [ModifyJS 1.1.0.3-neoforge](overview.md).

Save this in `kubejs/server_scripts/modifyjs_check-an-item-s-energy-capacity.js`. Restart Minecraft.

## Syntax

`KJSModuleUtils.getMaxEnergy(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `helmet` | Item stack to use. |

`KJSModuleUtils.getMaxEnergy(stack)` reads the maximum energy held by the first energy container.

## Example

```javascript
// Check the capacity of a fresh MekaSuit helmet.
ServerEvents.loaded(event => {
	// Create a helmet stack without equipping a player.
	const helmet = Item.of('mekanism:mekasuit_helmet')
	console.info('Has energy capacity: ' + (KJSModuleUtils.getMaxEnergy(helmet) > 0))
})
```

## What it does

A fresh MekaSuit helmet had positive capacity. A vanilla diamond hoe returned zero. This is the capacity, not the current energy stored.

## Issues

> On a fresh MekaSuit helmet, calling `KJSModuleUtils.getModuleByKjs(helmet, "mekanism:energy_unit")` raised a `NullPointerException` when the module was absent. The energy capacity check does not require a module lookup.
