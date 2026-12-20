---
title: "Identify an interaction target"
topic_id: core.server.interact-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.interact-entity.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/interact-entity.js`

```javascript
// Pass the event filter and callback.
ItemEvents.entityInteracted('minecraft:wheat', event =>
	console.info('CORE1201 interact ' + event.target.type + ' END')
)
```

## What it does

Filter the event by the held item, such as `minecraft:wheat`. Feeding a cow gave `minecraft:cow` in `event.target.type`, consumed one wheat and put the cow in love mode. The event distinguished the target pig from the diamond hoe in the main hand.
