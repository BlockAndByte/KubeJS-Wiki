---
layout: wiki
title: "Check a mob for special traits"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Inspect a zombie before spawning it.

```javascript
// Inspect a zombie before spawning it.
PlayerEvents.loggedIn(event => {
	// Create a zombie in memory.
	const mob = event.player.level.createEntity('minecraft:zombie')
	console.info('Zombie traits ' + MobTraits.isChampion(mob) + '/' + MobTraits.isTainted(mob) + '/' + MobTraits.traits(mob).empty)
})
```

## What it does

The unspawned zombie had no champion status, taint or traits. Spawn events could still change it.
