---
layout: wiki
title: "Apply an attribute modifier"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an emerald block with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:emerald_block', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Get player from this event.
	const player = event.player
	// Store the key identifier for use below.
	const key = 'minecraft:movement_speed'
	// Store the attribute base value result in original.
	const original = player.getAttributeBaseValue(key)
	player.setAttributeBaseValue(key, 0.25)
	player.modifyAttribute(key, 'example:extra', 0.125, 'add_value')
	// Store the attribute total value result in adjusted.
	const adjusted = player.getAttributeTotalValue(key)
	player.removeAttribute(key, 'example:extra')
	// Set the initial result value.
	const result = [
		player.getAttributeBaseValue(key),
		adjusted,
		player.getAttributeTotalValue(key)
	].join(' / ')
	player.setAttributeBaseValue(key, original)
	console.info('player-attribute ' + result)
})
```

## What it does

Right-click an emerald block to temporarily set base movement speed to 0.25, add 0.125 and remove the modifier. The test player returned to 0.25 before the script restored the original base. Other active modifiers may affect the total.

## Issues

> `setDefaultMovementSpeed` raised `NoSuchMethodError` in this build. The explicit movement-speed attribute worked.
