---
title: Handle a smelted item
topic_id: core.server.handle-a-smelted-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-a-smelted-item.example
section: Server scripts
related:
  - core.server.handle-a-crafted-item
  - core.server.handle-a-destroyed-item
  - core.server.handle-an-item-entity-interaction
  - core.server.handle-an-item-pickup
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.smelted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:baked_potato'` | Item produced by the recipe that triggers this listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.smelted` fires. |

`event.player.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_baked_potato_smelted'` | Scoreboard tag added to the entity. |

`event.player.addTag('kubejs_baked_potato_smelted')` Adds this scoreboard tag to the player.

## Example

```javascript
// Handle ItemEvents.smelted with the callback below.
// Filter, event handler.
ItemEvents.smelted('minecraft:baked_potato', event => {
	// Player using the values below.
	event.player.addTag('kubejs_baked_potato_smelted')
})
```

## What it does

Tags the player when they take a baked potato from the furnace output slot. A glass output leaves the tag unchanged.
