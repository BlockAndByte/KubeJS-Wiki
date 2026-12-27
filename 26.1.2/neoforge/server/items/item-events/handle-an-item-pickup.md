---
title: Handle an item pickup
check_scope: Full and partial in-world pickups
topic_id: core.server.handle-an-item-pickup
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-item-pickup.example
section: Server scripts
related:
  - core.server.handle-a-smelted-item
  - core.server.handle-an-item-entity-interaction
  - core.server.handle-an-item-right-click
  - core.server.eat-apple
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Mark a dropped stick before Minecraft moves it into the inventory. Read the marker after pickup so that approaching the stick alone does not tag the player.

## Syntax

`ItemEvents.canPickUp(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Matches a dropped stick while its stack still has an item ID. |
| `callback` | `event => { … }` | Marks this item entity before collection. |

`event.itemEntity.persistentData.putBoolean(key, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'kubejs_stick'` | Names the marker on the dropped item. |
| `value` | `true` | Records that this drop held sticks. |

`ItemEvents.pickedUp(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Checks the marker after collection. |

`event.itemEntity.persistentData.getBooleanOr(key, fallback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'kubejs_stick'` | Reads the marker on that same entity. |
| `fallback` | `false` | Ignores unmarked items. |

`event.player.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_stick_picked_up'` | Adds a scoreboard tag to the player. |

## Example

```javascript
// Mark the dropped stick while its stack still has an item ID.
// Filter, event handler.
ItemEvents.canPickUp('minecraft:stick', event => {
	// Store the marker on this dropped item.
	// Key, value.
	event.itemEntity.persistentData.putBoolean('kubejs_stick', true)
})

// Only tag the player after the marked item is picked up.
ItemEvents.pickedUp(event => {
	// Key, default value.
	if (event.itemEntity.persistentData.getBooleanOr('kubejs_stick', false)) {
		event.player.addTag('kubejs_stick_picked_up')
	}
})
```

## What it does

On KubeJS 8.0.8 and 8.0.9, collecting a stack of three sticks added `kubejs_stick_picked_up`. Collecting dirt left the player untagged. Check with `/tag @s list`.

## Issues

When only one stick fit, the inventory reached 64 and two sticks remained on the ground. The partial transfer did not add the tag. After space opened up on 8.0.9, the last two sticks entered the inventory and the tag appeared.

Using `ItemEvents.pickedUp('minecraft:stick', ...)` alone missed complete pickups on both builds. The unfiltered listener saw `minecraft:air` after the last stick moved into the inventory. Keep the item filter on `canPickUp`.
