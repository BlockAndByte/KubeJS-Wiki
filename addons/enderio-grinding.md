---
layout: wiki
title: "Set grinding ball properties"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use the grinding ball event to attach SAG mill settings to an item.

```javascript
// Change grinding ball data when the server builds its data maps.
EnderIOEvents.grindingBalls(event => {
	// Set the output, bonus and power multipliers, followed by durability.
	event.add('minecraft:stick', 1.5, 2, 0.5, 4321)
})
```

## What it does

The stick has an output multiplier of 1.5, a bonus multiplier of 2, a power multiplier of 0.5 and durability of 4321 in the grinding ball data map.
