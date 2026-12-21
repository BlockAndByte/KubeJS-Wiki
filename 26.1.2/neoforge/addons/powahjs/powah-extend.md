---
title: Increase Ender Cell capacity with an Eye of Ender
topic_id: addon.powahjs.powah-extend
kind: guide
addon_id: powahjs
folders:
  - server_scripts
examples:
  - addon.powahjs.powah-extend.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Register an Eye of Ender as an extender and insert it into the extender slot of a basic Ender Cell.

## Syntax

`event.add(item, capacity, stored)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:ender_eye'` | The extender item consumed by the Ender Cell. |
| `capacity` | `10000` | Capacity added to the channel, in FE. |
| `stored` | `500` | Energy added to the channel, in FE. |

## Example

```javascript
// Register an item that increases an Ender channel's capacity.
PowahEvents.registerEnderExtenders(event => {
	// Use one Eye of Ender ('minecraft:ender_eye') to add 10,000 FE of capacity and 500 FE of stored energy.
	event.add('minecraft:ender_eye', 10000, 500)
})
```

## What it does

The cell consumed one Eye of Ender. Capacity increased by 10,000 FE and stored energy increased by 500 FE.
