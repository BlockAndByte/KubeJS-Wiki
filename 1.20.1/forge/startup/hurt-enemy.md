---
title: "Record the item used to hit a target"
topic_id: core.startup.hurt-enemy
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.hurt-enemy.example1
---

Save this in `kubejs/startup_scripts/hurt-enemy.js`. Restart the server.

Run one example per registry ID. Other articles reuse this ID with different callbacks.

## Syntax

`event.create(id).unstackable().hurtEnemy(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'wand'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Handles an attack that hits a living target. |

`.hurtEnemy(callback)` gives the handler access to the target and weapon stack.

## Example

```javascript
// Select the item registry and supply a callback.
StartupEvents.registry('item', event => {
	// Register a wand that cannot stack.
	event.create('wand').unstackable()
		.hurtEnemy(ctx => {
			// Write the item ID under hit in the target's persistent data.
			ctx.target.persistentData.putString('hit',ctx.item.id)
			return true
		})
})
```

### Example with optional settings

Replace `event.create('wand')` with the following expression. Keep the rest of the chain in place.

`event.create('wand').rarity('rare').fireResistant().glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The callback recorded the wand's ID on the target pig and returned true.
