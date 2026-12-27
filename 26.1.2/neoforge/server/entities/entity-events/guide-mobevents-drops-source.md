---
title: Read the damage type during loot drops
topic_id: core.server.guide-mobevents-drops-source
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-drops-source.example
section: Server scripts
related:
  - core.server.guide-mobevents-afterhurt-source
  - core.server.guide-mobevents-beforehurt-source
  - core.server.guide-mobevents-death-source
  - core.server.guide-mobevents-checkspawn-entity
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

`event.source.getType()`

## Example

```javascript
// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	console.info('Read the damage type during loot drops = ' + event.source.getType())
})
```

## What it does

A hit attributed to the nearest player with `minecraft:player_attack` produced the type ID `player`.

The source reported `generic` for generic damage. Other sources can return different type IDs.
