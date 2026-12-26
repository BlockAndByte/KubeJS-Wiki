---
title: Handle a crafted item
topic_id: core.server.handle-a-crafted-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-a-crafted-item.example
section: Server scripts
related:
  - core.server.first-left
  - core.server.first-right
  - core.server.handle-a-destroyed-item
  - core.server.handle-a-smelted-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `ItemEvents.crafted` with the crafted item ID to respond to that output.

## Syntax

`ItemEvents.crafted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:torch'` | Item produced by the recipe that triggers this listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.crafted` fires. |

`event.player.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_crafted_verified'` | Scoreboard tag added to the entity. |

`event.player.addTag('kubejs_crafted_verified')` Adds this scoreboard tag to the player.

## Example

```javascript
// Handle ItemEvents.crafted with the callback below.
// Filter, event handler.
ItemEvents.crafted('minecraft:torch', event => {
	// Player using the values below.
	event.player.addTag('kubejs_crafted_verified')
})
```

## What it does

Adds a command tag to the player when the crafted output is a torch.
