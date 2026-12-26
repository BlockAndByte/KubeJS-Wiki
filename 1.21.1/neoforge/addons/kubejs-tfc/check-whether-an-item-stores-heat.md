---
title: "Check whether an item stores heat"
topic_id: addon.kubejs-tfc.check-whether-an-item-stores-heat
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.check-whether-an-item-stores-heat.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_check-whether-an-item-stores-heat.js`. Restart Minecraft.

## Syntax

`TFC.data.hasHeat(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `ingot` | Item stack to use. |

`hasHeat(stack)` tests for heat support. `getHeat(stack)` looks up the heat data.

## Example

```javascript
// Check the properties of copper when a player joins.
PlayerEvents.loggedIn(event => {
	// Create an ingot without changing the inventory.
	const ingot = Item.of('tfc:metal/ingot/copper')
	console.info('Can hold heat: ' + TFC.data.hasHeat(ingot))
})
```

## What it does

A copper ingot had heat data. This check does not heat or consume an ingot.
