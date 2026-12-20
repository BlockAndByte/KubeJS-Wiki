---
title: "Count menu slots"
topic_id: core.server.menu-opened
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-opened.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/menu-opened.js`

```javascript
// Pass the event filter and callback.
PlayerEvents.inventoryOpened('minecraft:generic_9x3', event =>
	console.info('CORE1201 menu opened ' + event.inventoryContainer.slots.size() + ' END')
)
```

## What it does

The `minecraft:generic_9x3` menu exposed 63 slots via `event.inventoryContainer.slots.size()`. The client and server agreed. The total includes the player inventory. The inventory event returned the same menu that the chest used.
