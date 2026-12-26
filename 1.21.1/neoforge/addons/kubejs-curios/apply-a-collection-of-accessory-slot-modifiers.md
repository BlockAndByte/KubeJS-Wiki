---
title: "Apply a collection of accessory slot modifiers"
topic_id: addon.kubejs-curios.apply-a-collection-of-accessory-slot-modifiers
kind: guide
addon_id: kubejs-curios
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-curios.apply-a-collection-of-accessory-slot-modifiers.example1
---

Requires [KubeJSCurios 2.0.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-curios_apply-a-collection-of-accessory-slot-modifiers.js`. Restart Minecraft.

## Syntax

`addTransientSlotModifiers(batch)` accepts a multimap from slot names to attribute modifiers. `removeSlotModifiers(batch)` removes that set.

## Example

```javascript
// Look for an existing ring slot when a player joins.
PlayerEvents.loggedIn(event => {
	// Use the player's Curios inventory.
	const slots = event.player.curios()
	if (!slots.getSlotCount('ring')) return
	// Build a collection of slot types and their modifiers.
	const batch = Java.loadClass('com.google.common.collect.HashMultimap').create()
	// Load Minecraft's modifier type.
	const Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
	// Associate the ring slot with a unique modifier that adds two slots.
	batch.put('ring', new Modifier('kubejs:additional', 2, 'add_value'))
	slots.addTransientSlotModifiers(batch)
	console.info('Expanded ring slots: ' + slots.getSlotCount('ring'))
	slots.removeSlotModifiers(batch)
})
```

## What it does

A player with two ring slots briefly had four. Removing the collection restored the original two slots. The example requires an existing ring slot.
