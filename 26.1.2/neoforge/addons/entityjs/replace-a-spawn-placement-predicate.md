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

## Syntax

`event.replace(type, placement, heightmap, predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:pig'` | Selects the type to use. |
| `placement` | `'on_ground'` | Replacement placement configuration for the structure. |
| `heightmap` | `'motion_blocking_no_leaves'` | Heightmap used to select the placement height. |
| `predicate` | `(type, level, reason, pos, random) => { … }` | Decides which values match. |

`event.replace(type, placement, heightmap, predicate)` replaces the pig placement rule. The predicate receives the entity type, level, spawn reason, position and random source. It accepts even X coordinates.

## Example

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

## What it does

The server’s spawn-placement check accepts the even X coordinate and rejects the adjacent odd one. This replaces the pig predicate and does not trigger a spawn by itself.
