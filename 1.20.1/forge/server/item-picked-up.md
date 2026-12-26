---
title: "Detect a completed pickup"
topic_id: core.server.item-picked-up
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-picked-up.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/item-picked-up.js`

## Syntax

`ItemEvents.pickedUp(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diamond'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.pickedUp` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.pickedUp('minecraft:diamond', event =>
	console.info('pickup ' + event.item.id)
)
```

## What it does

Using `ItemEvents.pickedUp` with the diamond filter reported one pickup. The previously empty inventory contained one diamond afterward. A constructed pickup event retained the item entity and the supplied stack separately. When they differed, `event.item` returned the supplied stack.
