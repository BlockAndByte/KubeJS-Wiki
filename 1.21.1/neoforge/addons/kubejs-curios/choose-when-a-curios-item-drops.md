---
title: "Choose when a Curios item drops"
topic_id: addon.kubejs-curios.choose-when-a-curios-item-drops
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-curios.choose-when-a-curios-item-drops.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/startup_scripts/kubejs-curios_choose-when-a-curios-item-drops.js`. Restart Minecraft.

## Syntax

`CurioCapability.create().canDrop(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `(slot, source, recentlyHit) => { … }` | Decides whether the equipped item drops on death. |

`CurioCapability.create().dropRule(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(slot, source, recentlyHit) => { … }` | Determines what happens to the equipped item on death. |

`canDrop(predicate)` converts a boolean into a drop rule. `dropRule(callback)` accepts an explicit rule.

## Example

```javascript
// Apply the same drop policy in two ways.
ItemEvents.modification(event => {
	// Select emeralds and use a boolean rule.
	event.modify('minecraft:emerald', item => {
		// The callback gets a slot, damage source and recent hit flag.
		const rules = CurioCapability.create()
			.canDrop((slot, source, recentlyHit) => recentlyHit)
		item.setCurioCapability(rules)
	})
	// Select diamonds and return an explicit rule.
	event.modify('minecraft:diamond', item => {
		// The third argument tells us whether the wearer was recently hit.
		const rules = CurioCapability.create()
			.dropRule((slot, source, recentlyHit) => recentlyHit ? 'always_drop' : 'always_keep')
		item.setCurioCapability(rules)
	})
})
```

## What it does

Both capabilities returned `ALWAYS_DROP` when the recent hit flag was true and `ALWAYS_KEEP` when false. The test queried the rules without killing a player.
