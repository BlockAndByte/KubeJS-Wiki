---
layout: wiki
title: "Check the damage source entities on death"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow dies.

```javascript
// Handle EntityEvents.death with the callback below.
EntityEvents.death('minecraft:cow', event => {
	console.info(
		'Check the damage source entities on death (death attacker) = ' +
			(event.getSource().getActual() == null)
	)
})

// Handle EntityEvents.death with the callback below.
EntityEvents.death('minecraft:cow', event => {
	console.info(
		'Check the damage source entities on death (death direct) = ' +
			(event.getSource().getImmediate() == null)
	)
})
```

## What it does

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
