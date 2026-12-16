---
layout: wiki
title: "Change incoming entity damage"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle EntityEvents.beforeHurt with the callback below.
EntityEvents.beforeHurt('minecraft:pig', event => {
	// Damage using the values below.
	event.damage = 1
})
```

## What it does

Sets incoming pig damage to one point. The test applies a three-point hit and checks that the pig loses one point of health.
