---
title: "Set the next oxidation stage"
topic_id: core.server.oxidation-stage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.oxidation-stage.example1
---

Save this in `kubejs/server_scripts/oxidation-stage.js`. Restart Minecraft and open a world.

## Syntax

`event.setOxidizable(from, to)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `from` | `'minecraft:granite'` | Original block before oxidation. |
| `to` | `'minecraft:polished_granite'` | Block that replaces it after oxidation. |

The surrounding `ServerEvents.generateData` callback runs at `'after_mods'`, after mods supply their data maps.

## Example

```javascript
// Apply the data change after mods load their entries.
ServerEvents.generateData('after_mods', event => {
	// Set the next oxidation stage of granite to polished granite.
	event.setOxidizable('minecraft:granite', 'minecraft:polished_granite')
})
```

## What it does

Sets polished granite as the next stage for granite in the oxidation map. This does not establish that granite starts receiving weathering ticks.
