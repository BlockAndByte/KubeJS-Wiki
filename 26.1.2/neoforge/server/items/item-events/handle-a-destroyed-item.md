---
title: Handle a destroyed item
topic_id: core.server.handle-a-destroyed-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-a-destroyed-item.example
section: Server scripts
related:
  - core.server.first-right
  - core.server.handle-a-crafted-item
  - core.server.handle-a-smelted-item
  - core.server.handle-an-item-entity-interaction
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.destroyed(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:wooden_pickaxe'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.destroyed` fires. |

`event.player.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_wooden_pickaxe_destroyed'` | Scoreboard tag added to the entity. |

`event.player.addTag('kubejs_wooden_pickaxe_destroyed')` Adds this scoreboard tag to the player.

## Example

```javascript
// Handle ItemEvents.destroyed with the callback below.
// Filter, event handler.
ItemEvents.destroyed('minecraft:wooden_pickaxe', event => {
	// Player using the values below.
	event.player.addTag('kubejs_wooden_pickaxe_destroyed')
})
```

## What it does

Tags the player when the destroyed item is a wooden pickaxe.
