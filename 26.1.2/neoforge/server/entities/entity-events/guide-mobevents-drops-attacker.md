---
title: Check the damage source entities during loot drops
topic_id: core.server.guide-mobevents-drops-attacker
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-drops-attacker.example
section: Server scripts
related:
  - core.server.guide-mobevents-afterhurt-attacker
  - core.server.guide-mobevents-beforehurt-attacker
  - core.server.guide-mobevents-death-attacker
  - core.server.guide-mobevents-drops-recent
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

## Syntax

`EntityEvents.drops(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.drops` fires. |

Read `event.source.actual` for the responsible entity and `event.source.immediate` for the direct source. Each example logs whether its value is missing.

The example reads `event.source` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	console.info(
		'Check the damage source entities during loot drops (drops attacker) = ' +
			(event.source.actual == null)
	)
})

// Handle EntityEvents.drops with the callback below.
// Entity type, drop handler.
EntityEvents.drops('minecraft:cow', event => {
	console.info(
		'Check the damage source entities during loot drops (drops direct) = ' +
			(event.source.immediate == null)
	)
})
```

## What it does

With a player as both the attacker and the direct source, both null checks returned `false`.

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
