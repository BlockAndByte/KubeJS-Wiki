---
title: Read Magmator fuel energy
topic_id: addon.powahjs.powah-fuel
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-fuel.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Look up the configured energy value for lava.

## Syntax

`Powah.getMagmatorFuel(fluidId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fluidId` | `'minecraft:lava'` | Identifies the fluid to look up. |

`Powah.getMagmatorFuel(fluidId)` reads the configured fuel energy for a fluid. Use [the heat source lookup](powah-lava.md) for heat instead.

## Example

```javascript
// Query fuel data when a player enters the world.
PlayerEvents.loggedIn(event => {
	console.info('Lava fuel energy ' + Powah.getMagmatorFuel('minecraft:lava'))
})
```

## What it does

The tested configuration returned 10000. This reads a fuel setting without running a machine.
