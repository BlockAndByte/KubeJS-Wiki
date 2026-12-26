---
title: Read a fluid heat source
topic_id: addon.powahjs.powah-lava
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-lava.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Check the configured heat of lava.

## Syntax

`Powah.getHeatSource(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:lava'` | Block whose heat value is requested. |

`Powah.getHeatSource(id)` reads the heat value. Compare it with [the Magmator fuel setting](powah-fuel.md).

## Example

```javascript
// Read heat source data when a player joins.
PlayerEvents.loggedIn(event => {
	console.info('Lava heat ' + Powah.getHeatSource('minecraft:lava'))
})
```

## What it does

Lava returned a heat value of 1000. This setting is separate from its Magmator fuel value.

## Heat and energy

Lava returned `1000` as a heat source and `10000` as Magmator fuel. Water returned `0` as a coolant. Choose the lookup that matches how the machine uses the fluid.
