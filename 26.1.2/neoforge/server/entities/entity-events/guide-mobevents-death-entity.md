---
title: Read the entity type on death
topic_id: core.server.guide-mobevents-death-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-death-entity.example
section: Server scripts
related:
  - core.server.guide-mobevents-beforehurt-entity
  - core.server.guide-mobevents-drops-entity
  - core.server.guide-mobevents-checkspawn-worldgen
  - core.server.guide-mobevents-checkspawn-reason
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow dies.

## Syntax

`EntityEvents.death(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.death` fires. |

`event.entity.type.toString()`

## Example

```javascript
// Handle EntityEvents.death with the callback below.
// Filter, event handler.
EntityEvents.death('minecraft:cow', event => {
	console.info('Read the entity type on death = ' + event.entity.type.toString())
})
```

## What it does

The event is filtered to a cow. The log prints `minecraft:cow`.
