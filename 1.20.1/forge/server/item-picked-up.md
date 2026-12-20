---
title: "Detect a completed pickup"
topic_id: core.server.item-picked-up
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-picked-up.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-picked-up.js`

```javascript
// Pass the event filter and callback.
ItemEvents.pickedUp('minecraft:diamond', event =>
	console.info('CORE1201 pickup ' + event.item.id + ' END')
)
```

## What it does

Using `ItemEvents.pickedUp` with the diamond filter reported one pickup. The previously empty inventory contained one diamond afterward. A constructed pickup event retained the item entity and the supplied stack separately. When they differed, `event.item` returned the supplied stack.
