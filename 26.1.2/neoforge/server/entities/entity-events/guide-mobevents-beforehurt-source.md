---
title: Read the damage type before damage
topic_id: core.server.guide-mobevents-beforehurt-source
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-beforehurt-source.example
section: Server scripts
related:
  - core.server.guide-mobevents-beforehurt-damage
  - core.server.guide-mobevents-afterhurt-source
  - core.server.guide-mobevents-drops-source
  - core.server.guide-mobevents-death-source
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Watch the server log when a pig takes damage.

## Syntax

`EntityEvents.beforeHurt(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:pig'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.beforeHurt` fires. |

`event.source.getType()`

## Example

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
// Filter, event handler.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info('Read the damage type before damage = ' + event.source.getType())
})
```

## What it does

A hit attributed to the nearest player with `minecraft:player_attack` produced the type ID `player`.

The source reported `generic` for generic damage. Other sources can return different type IDs.
