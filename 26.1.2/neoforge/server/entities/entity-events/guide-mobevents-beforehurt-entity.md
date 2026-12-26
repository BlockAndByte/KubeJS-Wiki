---
title: Read the entity type before damage
topic_id: core.server.guide-mobevents-beforehurt-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-beforehurt-entity.example
section: Server scripts
related:
  - core.server.guide-mobevents-checkspawn-entity
  - core.server.guide-mobevents-afterhurt-entity
  - core.server.guide-mobevents-drops-entity
  - core.server.guide-mobevents-death-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Watch the server log when a pig takes damage.

## Syntax

`EntityEvents.beforeHurt(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.beforeHurt` fires. |

`event.entity.type.toString()`

## Example

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
// Filter, event handler.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info('Read the entity type before damage = ' + event.entity.type.toString())
})
```

## What it does

The event is filtered to a pig. The log prints `minecraft:pig`.
