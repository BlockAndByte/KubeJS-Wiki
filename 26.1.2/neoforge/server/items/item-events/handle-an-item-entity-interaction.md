---
title: Handle an item interaction with an entity
topic_id: core.server.handle-an-item-entity-interaction
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-item-entity-interaction.example
section: Server scripts
related:
  - core.server.handle-a-destroyed-item
  - core.server.handle-a-smelted-item
  - core.server.handle-an-item-pickup
  - core.server.handle-an-item-right-click
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.entityInteracted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.entityInteracted` fires. |

`event.player.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_stick_interaction'` | Scoreboard tag added to the entity. |

`event.player.addTag('kubejs_stick_interaction')` Adds this scoreboard tag to the player.

## Example

```javascript
// Handle ItemEvents.entityInteracted with the callback below.
// Filter, event handler.
ItemEvents.entityInteracted('minecraft:stick', event => {
	// Player using the values below.
	event.player.addTag('kubejs_stick_interaction')
})
```

## What it does

Aim at the animal’s body before using the stick. A hit on the cow added `kubejs_stick_interaction`. A click above its back targeted the block behind it and left the player untagged.

Tags the player when they interact with an entity using a stick.
