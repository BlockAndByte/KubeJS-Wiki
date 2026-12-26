---
title: "Detect a crafted item"
topic_id: core.server.crafted
kind: guide
folders:
  - server_scripts
examples:
  - core.server.crafted.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/crafted.js`

## Syntax

`ItemEvents.crafted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:flint_and_steel'` | Item produced by the recipe that triggers this listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.crafted` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.crafted('minecraft:flint_and_steel', event =>
	console.info('crafted ' + event.item.id)
)
```

## What it does

Taking the flint and steel from the crafting menu moved one item to the inventory and logged `crafted minecraft:flint_and_steel`.
