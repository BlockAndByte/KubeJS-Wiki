---
title: Read the entity type after damage
topic_id: core.server.guide-mobevents-afterhurt-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-afterhurt-entity.example
section: Server scripts
related:
  - core.server.guide-mobevents-death-source
  - core.server.guide-mobevents-checkspawn-entity
  - core.server.guide-mobevents-beforehurt-entity
  - core.server.guide-mobevents-drops-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Watch the server log after a pig takes damage.

## Syntax

`EntityEvents.afterHurt(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.afterHurt` fires. |

`event.entity.type.toString()`

## Example

```javascript
// Handle EntityEvents.afterHurt with the callback below.
// Filter, event handler.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info('Read the entity type after damage = ' + event.entity.type.toString())
})
```

## What it does

The event is filtered to a pig. The log prints `minecraft:pig`.
