---
title: Replace a spawn-placement predicate
topic_id: addon.entityjs.replace-a-spawn-placement-predicate
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.replace-a-spawn-placement-predicate.example
section: Addons
---

Put this example in `kubejs/startup_scripts/`.

```javascript
// Handle EntityJSEvents.spawnPlacement with the callback below.
EntityJSEvents.spawnPlacement(event => {
	// Replace using the values below.
	// Type, placement, heightmap, predicate.
	event.replace(
		'minecraft:pig',
		'on_ground',
		'motion_blocking_no_leaves',
		(type, level, reason, pos, random) => pos.x % 2 === 0
	)
})
```

The server’s spawn-placement check accepts the even X coordinate and rejects the adjacent odd one. This replaces the pig predicate and does not trigger a spawn by itself.
