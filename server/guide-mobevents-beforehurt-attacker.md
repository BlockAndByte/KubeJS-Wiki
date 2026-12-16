---
layout: wiki
title: "Check the damage source entities before damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Watch the server log when a pig takes damage.

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities before damage (beforehurt attacker) = ' +
			(event.getSource().getActual() == null)
	)
})

// Handle EntityEvents.beforeHurt with the callback below.
EntityEvents.beforeHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities before damage (beforehurt direct) = ' +
			(event.getSource().getImmediate() == null)
	)
})
```

## What it does

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
