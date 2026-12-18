---
layout: wiki
title: "Read Magmator fuel energy"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Look up the configured energy value for lava.

```javascript
// Query fuel data when a player enters the world.
PlayerEvents.loggedIn(event => {
	console.info('Lava fuel energy ' + Powah.getMagmatorFuel('minecraft:lava'))
})
```

## What it does

The tested configuration returned 10000. This reads a fuel setting without running a machine.
