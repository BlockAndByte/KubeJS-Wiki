---
title: "Handle a chest closing"
topic_id: core.server.chest-closed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-closed.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chest-closed.js`

```javascript
// Handle a chest closing.
PlayerEvents.chestClosed(event =>
	console.info('CORE1201 chest closed ' + event.inventory.containerSize + ' END')
)
```

## What it does

Calling `player.closeMenu()` on the server closed the chest. In `PlayerEvents.chestClosed`, `event.inventory.containerSize` still returned 27.
