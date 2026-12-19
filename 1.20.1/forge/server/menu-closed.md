---
title: "Detect a closed menu"
topic_id: core.server.menu-closed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.menu-closed.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/menu-closed.js`

```javascript
// Pass the event filter and callback.
PlayerEvents.inventoryClosed('minecraft:generic_9x3', event =>
	console.info('CORE1201 menu closed END')
)
```

## What it does

A listener filtered to `minecraft:generic_9x3` ran once when the server closed the open menu. Use the chest-specific event to read the chest inventory itself.
