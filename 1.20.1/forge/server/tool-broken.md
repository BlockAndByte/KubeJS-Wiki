---
title: "Detect a tool breaking"
topic_id: core.server.tool-broken
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tool-broken.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tool-broken.js`

```javascript
// Pass the event filter and callback.
ItemEvents.destroyed('minecraft:wooden_pickaxe', event =>
	console.info('CORE1201 broken ' + event.item.id + '/' + event.hand + ' END')
)
```

## What it does

A wooden pickaxe with one use remaining broke when the player mined stone. The callback reported the original item ID and `MAIN_HAND`. The hand was empty after the break. The Forge wrapper preserved both the diamond hoe and the main hand supplied in the destruction event.
