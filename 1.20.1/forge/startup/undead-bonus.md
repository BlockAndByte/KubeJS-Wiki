---
title: "Add damage against undead targets"
topic_id: core.startup.undead-bonus
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.undead-bonus.example1
---

Save this in `kubejs/startup_scripts/undead-bonus.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).weapon().maxLevel(maxLevel).damageBonus(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'guard'` | Registry name for the new entry. |
| `maxLevel` | `3` | Highest permitted level. |
| `callback` | `(level,type) => { … }` | Calculates the additional damage from this enchantment. |

`.damageBonus(callback)` passes level and target type. The callback doubles the level for undead targets only.

## Example

```javascript
// Select the enchantment registry and supply a callback.
StartupEvents.registry('enchantment', event => {
	// Create a weapon enchantment with three levels.
	event.create('guard').weapon().maxLevel(3)
		// Use the enchantment level and target mob type to calculate bonus damage.
		.damageBonus((level,type) => type === 'undead' ? level*2 : 0)
})
```

## What it does

At level two, the bonus callback returned four for a zombie and zero for a pig. These are the callback values before any other combat adjustments.
