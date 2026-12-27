---
title: "Identify an interaction target"
topic_id: core.server.interact-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.interact-entity.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/interact-entity.js`

## Syntax

`ItemEvents.entityInteracted(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:wheat'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Runs when `ItemEvents.entityInteracted` fires. |

The example reads `event.target` from the callback parameter.

## Example

```javascript
// The first argument selects the item. The function handles matching events.
ItemEvents.entityInteracted('minecraft:wheat', event =>
	console.info('interact ' + event.target.type)
)
```

## What it does

Filter the event by the held item, such as `minecraft:wheat`. Feeding a cow gave `minecraft:cow` in `event.target.type`, consumed one wheat and put the cow in love mode. The event distinguished the target pig from the diamond hoe in the main hand.

## Related tasks

- [Choose the side for feeding](feeding-sides.md)
