---
title: Check a mob’s Speed effect
topic_id: addon.lootjs.lootjs-speed-filter
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-speed-filter.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use this helper to check for Speed II with at least ten seconds remaining.

## Syntax

`hasLongSpeedTwo(mob)`

Pass a living entity as `mob`. The helper returns the result of `filter.matches(mob)`. The first argument to `Java.cast` selects `MobEffectsPredicate`. The second supplies a list of effect conditions.

| Field | Value | Meaning |
| --- | --- | --- |
| `id` | `minecraft:speed` | Check the Speed effect. |
| `duration.amplifier` | `[1, 1]` | Both bounds are 1, which selects Speed II. |
| `duration.duration.min` | `200` | Require at least 200 ticks remaining. |

## Example

```javascript
// Check the mob’s effect level and remaining duration together.
function hasLongSpeedTwo(mob) {
	// LootJS reads the effect details from the outer duration field.
	// Class, value.
	const filter = Java.cast(MobEffectsPredicate, [{
		id: 'minecraft:speed',
		duration: {
			amplifier: [1, 1],
			duration: { min: 200 }
		}
	}])
	return filter.matches(mob)
}
```

## What it does

The helper matched Speed II with 200 or 400 ticks remaining. It rejected Speed II at 199 ticks, Speed I and Speed III. The amplifier starts at zero, so a value of 1 selects Speed II. Call this helper from a server script with a living mob.
