---
title: "Read the clicked block"
topic_id: core.server.right-click-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.right-click-block.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/right-click-block.js`

```javascript
// Pass the event filter and callback.
BlockEvents.rightClicked('minecraft:stone', event =>
	console.info('CORE1201 use ' + event.block.id + ' END')
)
```

## What it does

Using oak planks against stone triggered the listener filtered to `minecraft:stone`. The clicked block was stone even though the new block was planks. The right-click event distinguished the main hand and the north face of the target block.
