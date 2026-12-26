---
title: Handle entity damage
topic_id: core.server.handle-entity-damage
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-entity-damage.example
section: Server scripts
related:
  - core.server.handle-an-entity-death
  - core.server.handle-an-entity-spawn
  - core.server.handle-entity-drops
  - core.server.guide-mobevents-checkspawn-spawner
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`EntityEvents.afterHurt(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.afterHurt` fires. |

`event.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_pig_hurt'` | Scoreboard tag added to the entity. |

`event.entity.addTag('kubejs_pig_hurt')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Handle EntityEvents.afterHurt with the callback below.
// Filter, event handler.
EntityEvents.afterHurt('minecraft:pig', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_pig_hurt')
})
```

## What it does

Tags a pig after the damage event runs.
