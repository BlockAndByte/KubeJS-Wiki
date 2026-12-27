---
title: Read the damage type on death
topic_id: core.server.guide-mobevents-death-source
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-death-source.example
section: Server scripts
related:
  - core.server.guide-mobevents-beforehurt-source
  - core.server.guide-mobevents-drops-source
  - core.server.guide-mobevents-checkspawn-entity
  - core.server.guide-mobevents-afterhurt-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow dies.

## Syntax

`EntityEvents.death(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.death` fires. |

`event.source.getType()`

## Example

```javascript
// Handle EntityEvents.death with the callback below.
// Filter, event handler.
EntityEvents.death('minecraft:cow', event => {
	console.info('Read the damage type on death = ' + event.source.getType())
})
```

## What it does

A hit attributed to the nearest player with `minecraft:player_attack` produced the type ID `player`.

The source reported `generic` for generic damage. Other sources can return different type IDs.
