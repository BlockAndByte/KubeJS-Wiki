---
title: "Adjust one helmet's armor tier"
topic_id: core.startup.armor-tier-edit
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.armor-tier-edit.example1
---

Save this in `kubejs/startup_scripts/armor-tier-edit.js`. Restart the server.

## Syntax

`.modifyTier(callback)` adjusts the helmet after selecting its starting tier.

## Example

```javascript
// Choose the item registry and provide its callback.
StartupEvents.registry('item', event => {
	// Register a helmet ID and type with an iron tier.
	event.create('trial_hat','helmet').tier('iron')
		.modifyTier(tier => {
			tier.durabilityMultiplier=20
			tier.toughness=4
			tier.knockbackResistance=0.25
		})
})
```

## What it does

The helmet had 220 durability, four toughness and a knockback resistance modifier of 0.25. The durability multiplier of 20 was applied to a helmet base of eleven.
