---
layout: wiki
title: "Check the damage source entities during loot drops"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Save this script before starting the world. Read the server log when a cow drops loot.

```javascript
// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	console.info(
		'Check the damage source entities during loot drops (drops attacker) = ' +
			(event.getSource().getActual() == null)
	)
})

// Handle EntityEvents.drops with the callback below.
EntityEvents.drops('minecraft:cow', event => {
	console.info(
		'Check the damage source entities during loot drops (drops direct) = ' +
			(event.getSource().getImmediate() == null)
	)
})
```

## What it does

Checks whether the responsible entity and the immediate source are absent. Both checks returned `true` for generic damage with no attacker.
