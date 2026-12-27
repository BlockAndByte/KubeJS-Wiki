---
title: "Identify who used an item to attack"
topic_id: core.startup.hurt-enemy-attacker
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.hurt-enemy-attacker.example1
---

Save this in `kubejs/startup_scripts/hurt-enemy-attacker.js`. Restart the server.

## Syntax

`event.create(id).hurtEnemy(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'training_rod'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Handles an attack that hits a living target. |

`.hurtEnemy(callback)` exposes the attacker and target on the same context. The example records the attacker type on the target.

## Example

```javascript
// Register an item at startup.
StartupEvents.registry('item',event=>{
	// Handle attacks with the training rod.
	event.create('training_rod').hurtEnemy(ctx=>{
		// Save the source key with the attacking entity's type.
		ctx.target.persistentData.putString('source',ctx.attacker.type)
		return ctx.attacker.type==='minecraft:player'
	})
})
```

### Example with optional settings

Replace `event.create('training_rod')` with the following expression. Keep the rest of the chain in place.

`event.create('training_rod').rarity('rare').fireResistant().glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant()` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The callback stored the attacker's entity type on the target. It returned true for a player attacker and false for a pig attacker. A constructed context retained the tool and distinguished the target pig from the attacking cow. Swapping those roles changed equality.
