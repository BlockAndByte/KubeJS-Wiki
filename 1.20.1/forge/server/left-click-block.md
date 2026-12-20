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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/left-click-block.js`

```javascript
// Pass the event filter and callback.
BlockEvents.leftClicked('minecraft:stone', event =>
	console.info('CORE1201 hit ' + event.block.id + ' END')
)
```

## What it does

Starting a break action on stone triggered the left-click listener with `event.block.id` equal to `minecraft:stone`. Use the broken event to track a completed break. A click event on the north face of stone returned that face, the stone block and the held diamond hoe.
