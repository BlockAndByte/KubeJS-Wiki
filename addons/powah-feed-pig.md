---
layout: wiki
title: "Keep an animal alive during a transformation"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

This custom interaction exchanges a carrot for bone meal when you use it on a pig. The survival test used a simulated player.

```javascript
// Register a transformation for pigs.
PowahEvents.registerEntityTransforms(event => {
	// Keep the pig alive and consume the supplied carrot.
	event.add('kubejs:feed_pig', 'minecraft:carrot', 'minecraft:pig', Item.of('minecraft:bone_meal'))
		.killTarget(false)
		.consumeInput(true)
})
```

## What it does

With one carrot, bone meal replaced it in hand. With three carrots, two remained in hand and the bone meal went into inventory. The pig stayed alive. The same interaction on a cow left the carrot untouched.
