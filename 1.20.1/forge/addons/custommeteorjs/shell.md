---
title: "Replace the meteorite shell palette"
topic_id: addon.custommeteorjs.shell
kind: guide
addon_id: custommeteorjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.custommeteorjs.shell.example1
---

Requires [CustomMeteorJS 0.0.3](https://modrinth.com/mod/custommeteorjs/version/xrrhEODx).

`kubejs/startup_scripts/custommeteorjs_shell.js`

## Syntax

`event.clearShell()`

`event.shell(blockId, weight)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `blockId` | `'minecraft:stone'` | Block used to form the shell. |
| `weight` | `5` | Relative weight when choosing among entries. |

Call `event.clearShell()` before `event.shell(blockId, weight)` to replace the existing palette with weighted stone.

## Example

```javascript
// Set the outer layer of AE2 meteorites.
AE2MeteorEvent.create(event => {
	// Remove the default shell entries.
	event.clearShell()
	// Use stone as the shell block with a weight of 5.
	event.shell('minecraft:stone', 5)
})
```

## What it does

The shell palette contains one entry, stone with weight 5. This changes the palette for generation. The test inspected the palette before generating terrain.
