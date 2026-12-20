---
title: "Detect the start of mining"
topic_id: core.server.left-click-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.left-click-block.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/left-click-block.js`

```javascript
// The first argument selects the block. The function handles matching events.
BlockEvents.leftClicked('minecraft:stone', event =>
	console.info('hit ' + event.block.id)
)
```

## What it does

Starting a break action on stone triggered the left-click listener with `event.block.id` equal to `minecraft:stone`. Use the broken event to track a completed break. A click event on the north face of stone returned that face, the stone block and the held diamond hoe.
