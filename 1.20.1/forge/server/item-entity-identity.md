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

`kubejs/server_scripts/item-entity-identity.js`

## Syntax

`event.itemEntity.uuid` identifies one dropped entity. Drop and pick up a single diamond without other drops between the callbacks.

## Example

```javascript
// Track a dropped item through pickup.
let tracked
// The first argument selects the item. The function handles matching events.
ItemEvents.dropped('minecraft:diamond', event => {
	tracked = event.itemEntity.uuid
	console.info('drop ' + event.itemEntity.type)
})
// The first argument selects the item. The function handles matching events.
ItemEvents.canPickUp('minecraft:diamond', event =>
	console.info('allowed ' + tracked.equals(event.itemEntity.uuid))
)
// The first argument selects the item. The function handles matching events.
ItemEvents.pickedUp('minecraft:diamond', event =>
	console.info(
		'pickup ' +
			[tracked.equals(event.itemEntity.uuid), event.item.id].join('/')
	)
)
```

## What it does

Use `event.itemEntity.uuid` to identify the entity in the world. The diamond kept the same UUID through the drop, pickup permission check and successful pickup. Use `event.item` for the stack itself.
