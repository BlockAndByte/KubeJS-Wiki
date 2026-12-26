---
title: Track eating an apple
check_scope: Direct foodEaten call
topic_id: core.server.eat-apple
kind: guide
folders:
  - server_scripts
examples:
  - core.server.eat-apple.example
section: Server scripts
related:
  - core.server.handle-an-item-pickup
  - core.server.handle-an-item-right-click
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ItemEvents.foodEaten(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:apple'` | Food that triggers the handler. |
| `callback` | `event => { … }` | Runs when `ItemEvents.foodEaten` fires. |

`event.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'audit_apple_eaten'` | Scoreboard tag added to the entity. |

`event.entity.addTag('audit_apple_eaten')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Handle ItemEvents.foodEaten with the callback below.
// Filter, event handler.
ItemEvents.foodEaten('minecraft:apple', event => {
	// Entity using the values below.
	event.entity.addTag('audit_apple_eaten')
})
```

## What it does

Tags the player after eating an apple. The listener ran both for the last apple and for one from a stack of two. A carrot left the tag absent.

Calling `player.foodEaten(stack, stack.get('minecraft:food'))` directly dispatched the matching apple callback once. Hunger and stack size stayed unchanged. A carrot did not trigger the apple handler.
