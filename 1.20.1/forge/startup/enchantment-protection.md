---
title: "Calculate damage protection"
topic_id: core.startup.enchantment-protection
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-protection.example1
---

Save this in `kubejs/startup_scripts/enchantment-protection.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`.damageProtection(callback)` passes the level and damage source. This example uses only the level.

## Example

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		// Use the level and accept any damage source.
		.damageProtection((level,source) => level*3)
})
```

## What it does

The protection callback returned nine at level three with a fall damage source.
