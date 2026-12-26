---
title: "Detect a dropped item"
topic_id: core.server.drop-item
kind: guide
folders:
  - server_scripts
examples:
  - core.server.drop-item.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/drop-item.js`

## Syntax

`ItemEvents.dropped(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:diamond'` | Item whose inventory interaction triggers the listener. |
| `callback` | `event => { … }` | Runs when `ItemEvents.dropped` fires. |

The example reads `event.item` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.dropped('minecraft:diamond', event =>
	console.info('drop ' + event.item.id)
)
```

## What it does

Listen for `ItemEvents.dropped` with `minecraft:diamond` as the filter. Dropping the only diamond left the inventory empty and reported the diamond through `event.item.id`. The drop event returned the original item entity and the apple stack it carried.
