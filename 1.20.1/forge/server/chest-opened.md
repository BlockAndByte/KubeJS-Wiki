---
title: "Read the chest size"
topic_id: core.server.chest-opened
kind: guide
folders:
  - server_scripts
examples:
  - core.server.chest-opened.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/chest-opened.js`

```javascript
// Read the chest size.
PlayerEvents.chestOpened(event =>
	console.info('CORE1201 chest open ' + event.inventory.containerSize + ' END')
)
```

## What it does

Open a single chest and read `event.inventory.containerSize`. The chest opened with 27 slots. The corresponding complete menu had 63 slots. With a single chest, the event identified both the chest block and its block entity inventory.
