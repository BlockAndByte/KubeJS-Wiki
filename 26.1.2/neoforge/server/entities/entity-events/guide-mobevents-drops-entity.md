---
title: Read the entity type during loot drops
topic_id: core.server.guide-mobevents-drops-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-drops-entity.example
section: Server scripts
related:
  - core.server.guide-mobevents-afterhurt-entity
  - core.server.guide-mobevents-beforehurt-entity
  - core.server.guide-mobevents-death-entity
  - core.server.guide-mobevents-checkspawn-worldgen
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

`event.entity.type.toString()`

## Example

```javascript
// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	console.info(
		'Read the entity type during loot drops = ' + event.entity.type.toString()
	)
})
```

## What it does

The event is filtered to a cow. The log prints `minecraft:cow`.
