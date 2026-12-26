---
title: Handle an entity spawn
topic_id: core.server.handle-an-entity-spawn
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-entity-spawn.example
section: Server scripts
related:
  - core.server.guide-mobevents-drops-list
  - core.server.handle-an-entity-death
  - core.server.handle-entity-damage
  - core.server.handle-entity-drops
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `EntityEvents.spawned` with an entity type to handle spawns of that type.

## Syntax

`EntityEvents.spawned(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.spawned` fires. |

`event.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_spawn_verified'` | Scoreboard tag added to the entity. |

`event.entity.addTag('kubejs_spawn_verified')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Handle EntityEvents.spawned with the callback below.
// Filter, event handler.
EntityEvents.spawned('minecraft:pig', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_spawn_verified')
})
```

## What it does

Adds a command tag to spawned pigs. Cows are unaffected.
