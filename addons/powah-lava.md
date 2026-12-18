---
layout: wiki
title: "Read a fluid heat source"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Check the configured heat of lava.

```javascript
// Read heat source data when a player joins.
PlayerEvents.loggedIn(event => {
	console.info('Lava heat ' + Powah.getHeatSource('minecraft:lava'))
})
```

## What it does

Lava returned a heat value of 1000. This setting is separate from its Magmator fuel value.
