---
title: Handle entity drops
topic_id: core.server.handle-entity-drops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.handle-entity-drops.example
section: Server scripts
related:
  - core.server.handle-an-entity-spawn
  - core.server.handle-entity-damage
  - core.server.guide-mobevents-checkspawn-spawner
  - core.server.guide-mobevents-checkspawn-block
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

`event.entity.addTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs_cow_drops'` | Scoreboard tag added to the entity. |

This listener adds a tag to the cow during drop processing. It leaves `event.drops` unchanged.

`event.entity.addTag('kubejs_cow_drops')` Adds this scoreboard tag to the entity.

## Example

```javascript
// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	// Entity using the values below.
	event.entity.addTag('kubejs_cow_drops')
})
```

## What it does

Tags the cow during drop processing.
