---
title: "Read a block after breaking it"
topic_id: core.server.read-broken-block
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-broken-block.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/read-broken-block.js`

```javascript
// Pass the event filter and callback.
BlockEvents.broken('minecraft:oak_planks', event =>
	console.info('CORE1201 broken ' + event.block.id + ' END')
)
```

## What it does

In the break callback, `event.block.id` identified the oak planks. A new `level.getBlock(0, 80, 0).id` lookup after destruction returned air. Setting the XP on a constructed break event changed both the event and its backing value from 2 to 7. This checks the value before any orbs spawn.

## Issues

A block reference read before the break still reported planks afterward. Fetch the position again before deciding whether the space is empty.
