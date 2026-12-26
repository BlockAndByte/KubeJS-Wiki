---
title: "Detect the start of item use"
topic_id: core.server.use-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.use-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/use-item.js`

## Syntax

`ItemEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:apple'` | Item that must be used for this handler to run. |
| `callback` | `event => { … }` | Runs when `ItemEvents.rightClicked` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.rightClicked('minecraft:apple', event =>
	console.info('use ' + event.item.id)
)
```

## What it does

The apple listener received `event.item.id` when the player started using an apple. At that point `player.isUsingItem()` was true. Wait for the food event to track consumption. The click event exposed the held diamond hoe, the main hand and a ray trace result.
