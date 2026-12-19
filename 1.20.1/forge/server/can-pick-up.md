---
title: "Check a pickup attempt"
topic_id: core.server.can-pick-up
kind: guide
folders:
  - server_scripts
examples:
  - core.server.can-pick-up.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/can-pick-up.js`

```javascript
// Pass the event filter and callback.
ItemEvents.canPickUp('minecraft:diamond', event =>
	console.info('CORE1201 allowed ' + event.item.id + ' END')
)
```

## What it does

The `ItemEvents.canPickUp` listener received the diamond before pickup completed. Use `event.item.id` to identify the stack at this stage.
