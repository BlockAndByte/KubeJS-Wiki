---
title: Check the damage source entities before damage
topic_id: core.server.guide-mobevents-beforehurt-attacker
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-beforehurt-attacker.example
section: Server scripts
related:
  - core.server.change-incoming-entity-damage
  - core.server.guide-mobevents-afterhurt-attacker
  - core.server.guide-mobevents-drops-attacker
  - core.server.guide-mobevents-death-attacker
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Watch the server log when a pig takes damage.

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
// Filter, event handler.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities before damage (beforehurt attacker) = ' +
			(event.source.actual == null)
	)
})

// Handle EntityEvents.beforeHurt with the callback below.
// Filter, event handler.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities before damage (beforehurt direct) = ' +
			(event.source.immediate == null)
	)
})
```

## What it does

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
