---
title: "Track a dropped item through pickup"
topic_id: core.server.item-entity-identity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-entity-identity.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-entity-identity.js`

```javascript
// Track a dropped item through pickup.
let tracked
// Pass the event filter and callback.
ItemEvents.dropped('minecraft:diamond', event => {
	tracked = event.itemEntity.uuid
	console.info('CORE1201 drop ' + event.itemEntity.type + ' END')
})
// Pass the event filter and callback.
ItemEvents.canPickUp('minecraft:diamond', event =>
	console.info('CORE1201 allowed ' + tracked.equals(event.itemEntity.uuid) + ' END')
)
// Pass the event filter and callback.
ItemEvents.pickedUp('minecraft:diamond', event =>
	console.info(
		'CORE1201 pickup ' +
			[tracked.equals(event.itemEntity.uuid), event.item.id].join('/') +
			' END'
	)
)
```

## What it does

Use `event.itemEntity.uuid` to identify the entity in the world. The diamond kept the same UUID through the drop, pickup permission check and successful pickup. Use `event.item` for the stack itself.
