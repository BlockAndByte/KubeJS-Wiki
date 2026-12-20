---
title: "Detect a dropped item"
topic_id: core.server.drop-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.drop-item.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/drop-item.js`

```javascript
// Pass the event filter and callback.
ItemEvents.dropped('minecraft:diamond', event =>
	console.info('CORE1201 drop ' + event.item.id + ' END')
)
```

## What it does

Listen for `ItemEvents.dropped` with `minecraft:diamond` as the filter. Dropping the only diamond left the inventory empty and reported the diamond through `event.item.id`. The drop event returned the original item entity and the apple stack it carried.
