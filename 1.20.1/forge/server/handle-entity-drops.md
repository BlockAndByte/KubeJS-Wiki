---
title: "Handle entity drops"
topic_id: core.server.handle-entity-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-entity-drops.example1
---

Save this in `kubejs/server_scripts/handle-entity-drops.js`. Start the server.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

Select pigs and log their entity type when drops are collected. Compare the order with `EntityEvents.death`.

## Example

```javascript
// Log the pig's type when it dies.
EntityEvents.death('minecraft:pig', event => {
	console.info('Death of ' + event.entity.type)
})

// Log the type again when Forge collects the drops.
EntityEvents.drops('minecraft:pig', event => {
	console.info('Drops from ' + event.entity.type)
})
```

## What it does

The lethal hit on a pig triggered `EntityEvents.death` followed by the Forge `EntityEvents.drops` callback. Both exposed `minecraft:pig` through `event.entity.type`. A Forge drop event with one apple entity retained that entity, the damage source, a looting level of 2 and the recent-hit flag.
