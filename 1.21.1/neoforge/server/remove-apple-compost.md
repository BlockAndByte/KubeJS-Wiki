---
title: "Remove a compostable item"
topic_id: core.server.remove-apple-compost
kind: guide
folders:
  - server_scripts
examples:
  - core.server.remove-apple-compost.example1
---

Save this in `kubejs/server_scripts/remove-apple-compost.js`. Restart Minecraft and open a world.

## Syntax

`event.removeCompostable(items)`

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `items` | `'minecraft:apple'` | The item whose entry changes. |

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Remove apples from the compostable item list.
	event.removeCompostable('minecraft:apple')
})
```

## What it does

Removes the apple entry from the composting map. Wheat stays in the map.
