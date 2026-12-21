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

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.weapon()`, `.minLevel(1)`, `.maxLevel(4)`, `.rare()`, `.treasureOnly()`, `.untradeable()`, `.undiscoverable()`.

## Example

```javascript
// Select the enchantment registry and supply a builder callback.
StartupEvents.registry('enchantment', event => {
	// Set the supported equipment, level range and availability.
	event.create('sunlight').weapon().minLevel(1).maxLevel(4).rare().treasureOnly().untradeable().undiscoverable()
})
```

## What it does

The enchantment accepted a diamond sword and rejected a stick. It reported levels one through four, rare rarity and treasure-only status. Trading and discovery were disabled. Setting `category('bow')` accepted a bow and rejected a stick. Using `rarity('rare')`, `minLevel(2)` and `maxLevel(5)` produced a rare enchantment with levels 2 through 5.
