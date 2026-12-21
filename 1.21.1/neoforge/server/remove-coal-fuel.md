---
title: "Remove a furnace fuel"
topic_id: core.server.remove-coal-fuel
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-coal-fuel.example1
---

Save this in `kubejs/server_scripts/remove-coal-fuel.js`. Restart Minecraft and open a world.

## Syntax

`event.removeFurnaceFuel(items)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:coal'` | The item whose entry changes. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Remove coal from the furnace fuel data map.
	event.removeFurnaceFuel('minecraft:coal')
})
```

## What it does

Removes coal from the NeoForge fuel map. This check only covers the map entry. Other mods can supply fuel behavior separately.
