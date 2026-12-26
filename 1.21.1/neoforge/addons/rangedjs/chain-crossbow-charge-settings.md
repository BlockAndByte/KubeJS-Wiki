---
title: "Chain crossbow charge settings"
topic_id: addon.rangedjs.chain-crossbow-charge-settings
kind: guide
addon_id: rangedjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.rangedjs.chain-crossbow-charge-settings.example1
---

Requires [RangedJS 1.3.1-neoforge-1.21.1](overview.md).

Save this in `kubejs/server_scripts/rangedjs_chain-crossbow-charge-settings.js`. Restart Minecraft.

## Syntax

`fullChargeTick(ticks)` and `fullChargeTick(ticks, factor)` configure the charge time. The second form also takes a Quick Charge factor.

## Example

```javascript
// Check whether the charge setting supports chaining.
ServerEvents.loaded(event => {
	// Load the crossbow configuration class.
	const Settings = Java.loadClass('com.vomiter.rangedjs.item.crossbow.CrossbowAttributes')
	// Create an independent configuration.
	const settings = new Settings()
	// Pass the charge time in ticks and the Quick Charge factor.
	const changed = settings.fullChargeTick(30, 4)
	console.info('Supports chaining: ' + (changed === settings))
})
```

## What it does

Both calls returned the same configuration object. This checks chaining only. It does not register a weapon or measure its firing time.
