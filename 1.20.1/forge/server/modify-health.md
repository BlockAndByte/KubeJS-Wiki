---
title: "Apply a temporary health modifier"
topic_id: core.server.modify-health
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-health.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/modify-health.js`

## Syntax

`z.modifyAttribute(attribute, id, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.max_health'` | Attribute to modify. |
| `id` | `'kubejs:bonus'` | Identifier that distinguishes this modifier from others on the same attribute. |
| `amount` | `5` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'addition'` | How the modifier changes the attribute. |

`z.modifyAttribute(attribute, id, amount, operation)` applies a named modifier to maximum health.

## Example

```javascript
// Apply a temporary health modifier.
ServerEvents.loaded(event => {
	// Prepare a zombie.
	let z = event.server.overworld().createEntity('minecraft:zombie')
	z.mainHandItem = 'minecraft:diamond_hoe'
	z.headArmorItem = 'minecraft:iron_helmet'
	// Check for the equipped hoe.
	let held = z.isHoldingInAnyHand('minecraft:diamond_hoe')
	z.damageHeldItem()
	// Apply a temporary health modifier.
	z.damageHeldItem('main_hand', 3)
	z.damageEquipment('head')
	// Apply a temporary health modifier.
	z.damageEquipment('head', 2)
	// Read tool damage.
	let hand = z.mainHandItem.damageValue
	// Read helmet damage.
	let head = z.headArmorItem.damageValue
	let broken = 0
	// Apply a temporary health modifier.
	z.damageEquipment('head', 2000, stack => broken++)
	// Apply a temporary health modifier.
	z.damageHeldItem('main_hand', 2000, stack => broken++)
	// Save the starting health limit.
	let before = z.maxHealth
	// Apply a temporary health modifier.
	z.modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')
	// Read the modified limit.
	let added = z.maxHealth
	// Apply a temporary health modifier.
	z.removeAttribute('minecraft:generic.max_health', 'kubejs:bonus')
	console.info('wear ' + [held, hand, head].join('/'))
	console.info(
		'broken ' +
			[broken, z.headArmorItem.empty, z.mainHandItem.empty].join('/')
	)
	console.info('bonus ' + [before, added, z.maxHealth].join('/'))
})
```

## What it does

Calling `modifyAttribute('minecraft:generic.max_health', 'kubejs:bonus', 5, 'addition')` raised a zombie's maximum health from 20 to 25. Calling `removeAttribute('minecraft:generic.max_health', 'kubejs:bonus')` restored 20. A three-point bonus raised a player’s maximum from 24 to 27 on the server. Removing it restored 24.
