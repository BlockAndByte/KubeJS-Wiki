---
title: Apply an attribute modifier
topic_id: core.server.player-attribute
kind: guide
folders:
  - server_scripts
examples:
  - core.server.player-attribute.example
section: Server scripts
related:
  - core.startup.attribute-category
  - core.startup.attribute-monster
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

## Syntax

`player.modifyAttribute(key, id, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `key` | Key to look up or store. |
| `id` | `'example:extra'` | Identifier that distinguishes this modifier from others on the same attribute. |
| `amount` | `0.125` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'add_value'` | How the modifier changes the attribute. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:emerald_block'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`player.getAttributeBaseValue(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `key` | Identifier of the attribute whose base value is requested. |

`player.modifyAttribute(key, id, amount, operation)` adds a modifier to the selected attribute. Use the same ID to remove it before restoring the original base value.

`player.getAttributeBaseValue(key)` Store the attribute base value result in original.

## Example

```javascript
// Match minecraft:emerald_block, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Get player from this event.
	const player = event.player
	// Store the key identifier for use below.
	const key = 'minecraft:movement_speed'
	// Store the attribute base value result in original.
	const original = player.getAttributeBaseValue(key)
	// Attribute, base value.
	player.setAttributeBaseValue(key, 0.25)
	// Attribute, ID, amount, operation.
	player.modifyAttribute(key, 'example:extra', 0.125, 'add_value')
	// Store the attribute total value result in adjusted.
	const adjusted = player.getAttributeTotalValue(key)
	// Attribute, modifier ID.
	player.removeAttribute(key, 'example:extra')
	// Set the initial result value.
	const result = [
		player.getAttributeBaseValue(key),
		adjusted,
		player.getAttributeTotalValue(key)
	].join(' / ')
	// Attribute, base value.
	player.setAttributeBaseValue(key, original)
	console.info('player-attribute ' + result)
})
```

## What it does

Right-click an emerald block to temporarily set base movement speed to 0.25, add 0.125 and remove the modifier. The test player returned to 0.25 before the script restored the original base. Other active modifiers may affect the total.

## Issues

> `setDefaultMovementSpeed` raised `NoSuchMethodError` in this build. The explicit movement-speed attribute worked.
