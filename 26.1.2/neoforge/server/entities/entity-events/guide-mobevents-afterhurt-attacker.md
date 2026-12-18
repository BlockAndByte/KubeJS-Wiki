---
title: Check the damage source entities after damage
topic_id: core.server.guide-mobevents-afterhurt-attacker
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-mobevents-afterhurt-attacker.example
section: Server scripts
related:
  - core.server.change-incoming-entity-damage
  - core.server.guide-mobevents-beforehurt-attacker
  - core.server.guide-mobevents-drops-attacker
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Save this script before starting the world. Watch the server log after a pig takes damage.

```javascript
// Handle EntityEvents.afterHurt with the callback below.
// Filter, event handler.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities after damage (afterhurt attacker) = ' +
			(event.source.actual == null)
	)
})

// Handle EntityEvents.afterHurt with the callback below.
// Filter, event handler.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities after damage (afterhurt direct) = ' +
			(event.source.immediate == null)
	)
})
```

## What it does

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
