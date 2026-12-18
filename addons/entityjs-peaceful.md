---
layout: wiki
title: "Keep zombies on Peaceful"
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../startup/index.md)

Use EntityJS to keep existing zombies when the difficulty changes to Peaceful.

```javascript
// Apply the EntityJS change during startup
EntityJSEvents.modifyEntity(event => {
	// Keep zombies on Peaceful
	event.modify('minecraft:zombie', builder => {
		builder.shouldDespawnInPeaceful(false)
	})
})
```

## What it does

The Peaceful difficulty check leaves the zombie in the world. Other despawn rules still apply.
