---
title: "Exclude an enchantment combination"
topic_id: core.startup.enchantment-compatibility
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.enchantment-compatibility.example1
---

Save this in `kubejs/startup_scripts/enchantment-compatibility.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).weapon().maxLevel(maxLevel).checkCompatibility(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'guard'` | Registry name for the new entry. |
| `maxLevel` | `3` | Highest permitted level. |
| `callback` | `id => { … }` | Determines whether the two enchantments can coexist. |

`.checkCompatibility(callback)` receives the other enchantment ID and returns whether to allow it.

## Example

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		.checkCompatibility(id => String(id) !== 'minecraft:sharpness')
})
```

### Example with optional settings

Replace `event.create('guard')` with the following expression. Keep the rest of the chain in place.

`event.create('guard').uncommon()`

- `.uncommon()` Sets the enchantment rarity to uncommon.

## What it does

The compatibility check rejected Sharpness and the enchantment itself while allowing Unbreaking.
