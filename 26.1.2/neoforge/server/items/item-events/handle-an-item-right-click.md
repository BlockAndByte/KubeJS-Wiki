---
title: Handle an item right click
topic_id: core.server.handle-an-item-right-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-item-right-click.example
section: Server scripts
related:
  - core.server.handle-an-item-entity-interaction
  - core.server.handle-an-item-pickup
  - core.server.eat-apple
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:stick'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.rightClicked` fires. |

`event.player.addTag('kubejs_stick_used')` Adds this scoreboard tag to the player.

## Example

```javascript
// Match the held item (minecraft:stick), then run the callback on right-click.
ItemEvents.rightClicked('minecraft:stick', event => {
	// Player using the values below.
	event.player.addTag('kubejs_stick_used')
})
```

## What it does

Tags a player when the held item is a stick. The feather control leaves the player untagged.
