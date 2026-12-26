---
title: Handle an entity death
topic_id: core.server.handle-an-entity-death
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-an-entity-death.example
section: Server scripts
related:
  - core.server.guide-mobevents-checkspawn-level
  - core.server.guide-mobevents-drops-list
  - core.server.handle-an-entity-spawn
  - core.server.handle-entity-damage
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`EntityEvents.death(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.death` fires. |

`event.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_cow_died'` | Scoreboard tag added to the entity. |

`event.entity.addTag('kubejs_cow_died')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Handle EntityEvents.death with the callback below.
// Filter, event handler.
EntityEvents.death('minecraft:cow', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_cow_died')
})
```

## What it does

Tags the cow when its death event runs. The pig remains unaffected.
