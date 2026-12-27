---
title: Check the damage source entities on death
topic_id: core.server.guide-mobevents-death-attacker
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-death-attacker.example
section: Server scripts
related:
  - core.server.guide-mobevents-beforehurt-attacker
  - core.server.guide-mobevents-drops-attacker
  - core.server.guide-mobevents-drops-recent
  - core.server.guide-mobevents-checkspawn-level
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Read the server log when a cow dies.

## Syntax

`EntityEvents.death(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:cow'` | Entity type that the listener accepts. |
| `callback` | `event => { … }` | Runs when `EntityEvents.death` fires. |

Read `event.source.actual` for the responsible entity and `event.source.immediate` for the direct source. Each example logs whether its value is missing.

The example reads `event.source` from the callback parameter.

## Example

```javascript
// Handle EntityEvents.death with the callback below.
// Filter, event handler.
EntityEvents.death('minecraft:cow', event => {
	console.info(
		'Check the damage source entities on death (death attacker) = ' +
			(event.source.actual == null)
	)
})

// Handle EntityEvents.death with the callback below.
// Filter, event handler.
EntityEvents.death('minecraft:cow', event => {
	console.info(
		'Check the damage source entities on death (death direct) = ' +
			(event.source.immediate == null)
	)
})
```

## What it does

With a player as both the attacker and the direct source, both null checks returned `false`.

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
