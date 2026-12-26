---
title: Inspect the spawner wrapper
topic_id: core.server.guide-mobevents-checkspawn-spawner
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-checkspawn-spawner.example
section: Server scripts
related:
  - core.server.handle-entity-damage
  - core.server.handle-entity-drops
  - core.server.guide-mobevents-checkspawn-block
  - core.server.guide-mobevents-afterhurt-damage
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Check the server log when a chicken spawns.

## Syntax

`EntityEvents.checkSpawn(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:chicken'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.checkSpawn` fires. |

`event.spawner.block()`

Check `event.spawner` first. In this command spawn the wrapper existed, so the other two examples could check its block and entity separately.

## Example

```javascript
// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Inspect the spawner wrapper (checkspawn spawner) = ' + (event.spawner == null)
	)
})

// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Inspect the spawner wrapper (checkspawn block null) = ' +
			(event.spawner.block() == null)
	)
})

// Handle EntityEvents.checkSpawn with the callback below.
// Filter, event handler.
EntityEvents.checkSpawn('minecraft:chicken', event => {
	console.info(
		'Inspect the spawner wrapper (checkspawn entity null) = ' +
			(event.spawner.entity() == null)
	)
})
```

## What it does

For a command spawn, the wrapper existed even though its block and entity were both absent. The log showed `false`, `true` and `true`.
