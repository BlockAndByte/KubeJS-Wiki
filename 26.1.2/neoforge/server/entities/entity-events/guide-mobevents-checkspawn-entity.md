---
title: Read the entity during a spawn check
topic_id: core.server.guide-mobevents-checkspawn-entity
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-checkspawn-entity.example
section: Server scripts
related:
  - core.server.guide-mobevents-drops-source
  - core.server.guide-mobevents-death-source
  - core.server.guide-mobevents-afterhurt-entity
  - core.server.guide-mobevents-beforehurt-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chicken'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

`event.entity.type.toString()`

## Example

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info('Read the entity during a spawn check = ' + event.entity.type.toString())
})
```

## What it does

The chicken spawn check logs `minecraft:chicken`.
