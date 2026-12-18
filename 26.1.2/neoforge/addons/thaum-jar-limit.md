---
title: Fill a jar to its limit
topic_id: addon.kubejs-thaumaturge.thaum-jar-limit
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-jar-limit.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Request one unit more than the capacity of a normal jar.

```javascript
// Request one unit more than the capacity of a normal jar.
PlayerEvents.loggedIn(event => {
	// Use a fresh jar without changing the player's inventory.
	const jar = Item.of('thaumaturge:jar_normal')
	// Read the capacity for Aer.
	const limit = Essentia.itemCapacity(jar, 'thaumaturge:aer')
	// Ask for one extra unit.
	const fill = Essentia.fillItem(jar, 'thaumaturge:aer', limit + 1)
	console.info('Jar limit ' + (limit > 0 && fill.amountMoved() === limit))
})
```

## What it does

The jar accepts exactly its capacity. Use amountMoved() to find out how much actually fit.
