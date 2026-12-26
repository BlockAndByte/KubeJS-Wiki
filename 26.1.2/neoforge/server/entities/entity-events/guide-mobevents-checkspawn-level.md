---
title: Compare a spawn event’s level with the entity’s level
topic_id: core.server.guide-mobevents-checkspawn-level
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-checkspawn-level.example
section: Server scripts
related:
  - core.server.guide-mobevents-death-attacker
  - core.server.guide-mobevents-drops-recent
  - core.server.guide-mobevents-drops-list
  - core.server.handle-an-entity-death
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chicken'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

The example reads `event.level` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Compare a spawn events level with the entitys level = ' +
			(event.level == event.entity.level)
	)
})
```

## What it does

The two level references matched for the chicken.
