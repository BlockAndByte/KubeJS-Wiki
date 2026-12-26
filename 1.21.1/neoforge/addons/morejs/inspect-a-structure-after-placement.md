---
title: "Inspect a structure after placement"
topic_id: addon.morejs.inspect-a-structure-after-placement
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.inspect-a-structure-after-placement.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_inspect-a-structure-after-placement.js`. Restart Minecraft.

## Syntax

`event.id` identifies the structure. `event.chunkPos` identifies the chunk for this callback. `event.intersectionPieces` lists the pieces intersecting that chunk.

## Example

```javascript
// Report the first desert pyramid placement seen after the scripts load.
let reportedPyramid = false

// A structure can overlap several chunks.
MoreJS.structureAfterPlace(event => {
	if (reportedPyramid || String(event.id) != 'minecraft:desert_pyramid') return
	reportedPyramid = true
	console.info('Placed: ' + event.id)
})
```

## What it does

Placing a desert pyramid produced a callback with the pyramid ID. Its bounding box intersected the reported chunk. The flag limits the message to one placement per script load.
