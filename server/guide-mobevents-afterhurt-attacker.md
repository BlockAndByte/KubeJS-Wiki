---
layout: wiki
title: "Check the damage source entities after damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Watch the server log after a pig takes damage.

```javascript
// Handle EntityEvents.afterHurt with the callback below.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities after damage (afterhurt attacker) = ' +
			(event.getSource().getActual() == null)
	)
})

// Handle EntityEvents.afterHurt with the callback below.
EntityEvents.afterHurt('minecraft:pig', event => {
	console.info(
		'Check the damage source entities after damage (afterhurt direct) = ' +
			(event.getSource().getImmediate() == null)
	)
})
```

## What it does

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
