---
title: "Read the looting level of a drop event"
topic_id: core.server.drop-context
kind: guide
folders:
  - server_scripts
examples:
  - core.server.drop-context.example1
---

Save this in `kubejs/server_scripts/drop-context.js`. Start the server.

## Syntax

`event.isRecentlyHit()`

Reports recent player involvement. This listener logs pig deaths. It does not attack the pig.

## Example

```javascript
// Check the looting level and whether a player recently hit this pig.
EntityEvents.drops('minecraft:pig', event => {
	console.info('Looting level ' + event.lootingLevel)
	console.info('Hit by player ' + event.isRecentlyHit())
})
```

## What it does

In a separate test with lethal damage and no player attack, `event.lootingLevel` was zero and `event.isRecentlyHit()` returned false.
