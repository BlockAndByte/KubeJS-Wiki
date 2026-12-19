---
title: "Register an enchantment"
topic_id: core.startup.enchantment
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment.example1
---

Save this in `kubejs/startup_scripts/enchantment.js`. Restart the server.

```javascript
// Select the enchantment registry and supply a builder callback.
StartupEvents.registry('enchantment', event => {
	// Set the supported equipment, level range and availability.
	event.create('sunlight').weapon().minLevel(1).maxLevel(4).rare().treasureOnly().untradeable().undiscoverable()
})
```

## What it does

The enchantment accepted a diamond sword and rejected a stick. It reported levels one through four, rare rarity and treasure-only status. Trading and discovery were disabled.
