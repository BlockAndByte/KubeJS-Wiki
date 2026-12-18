---
layout: wiki
title: "Cancel a ritual before it starts"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Stop altar rituals in the overworld.

```javascript
// Cancel every altar start in the overworld.
SummoningRituals.start(event => {
	if (String(event.level.dimension) !== 'minecraft:overworld') return
	console.info('Stopping overworld ritual')
	// Prevent the ritual from progressing to completion.
	event.cancel()
})
```

## What it does

The altar did not advance or fire a completion callback. This applies to every altar in the overworld.
