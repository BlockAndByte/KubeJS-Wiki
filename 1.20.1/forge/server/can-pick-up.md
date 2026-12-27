---
title: "Check a pickup attempt"
topic_id: core.server.can-pick-up
kind: guide
folders:
  - server_scripts
examples:
  - core.server.can-pick-up.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/can-pick-up.js`

## Syntax

`ItemEvents.canPickUp(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diamond'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.canPickUp` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.canPickUp('minecraft:diamond', event =>
	console.info('allowed ' + event.item.id)
)
```

## What it does

The `ItemEvents.canPickUp` listener received the diamond before pickup completed. Use `event.item.id` to identify the stack at this stage.

## Related tasks

- [Handle use on an entity](interact-entity.md)
