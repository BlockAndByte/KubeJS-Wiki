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

```javascript
// Check the looting level and whether a player recently hit this pig.
EntityEvents.drops('minecraft:pig', event => {
	console.info('Looting level ' + event.lootingLevel)
	console.info('Hit by player ' + event.isRecentlyHit())
})
```

## What it does

When the script dealt lethal damage to the pig without a player attack, `event.lootingLevel` was zero and `event.isRecentlyHit()` returned false.
