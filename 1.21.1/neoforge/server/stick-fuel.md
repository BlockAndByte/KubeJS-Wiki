---
title: "Change furnace burn time"
topic_id: core.server.stick-fuel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stick-fuel.example1
---

Save this in `kubejs/server_scripts/stick-fuel.js`. Restart Minecraft and open a world.

## Syntax

`event.setFurnaceFuel(items, ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:stick'` | Items to register as furnace fuel. |
| `ticks` | `300` | Number of ticks the item burns as fuel. |

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Give a stick 300 ticks of burn time.
	event.setFurnaceFuel('minecraft:stick', 300)
})
```

## What it does

The loaded fuel map assigns 300 ticks to a stick. That is 15 seconds at 20 ticks per second.
