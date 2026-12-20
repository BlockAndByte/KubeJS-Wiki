---
title: "Detect block placement"
topic_id: core.server.detect-placement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.detect-placement.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/detect-placement.js`

```javascript
// Pass the event filter and callback.
BlockEvents.placed('minecraft:oak_planks', event =>
	console.info('CORE1201 placed ' + event.block.id + ' END')
)
```

## What it does

Filter `BlockEvents.placed` by `minecraft:oak_planks`. Placing planks on stone gave the callback the planks ID and reduced the held stack from two to one. The placement event exposed the farmland block, the entity and the level supplied to it.
