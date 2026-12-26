---
title: "Add an attribute to a chest reward"
topic_id: addon.lootjs.add-an-attribute-to-a-chest-reward
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.add-an-attribute-to-a-chest-reward.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_add-an-attribute-to-a-chest-reward.js`. Restart Minecraft.

## Syntax

`withModifierAdded(attribute, modifier, slot)` creates a changed component. `set(component, value)` writes it to the reward.

## Example

```javascript
// Add a diamond hoe with an extra attack damage modifier.
LootJS.modifiers(event => {
	// Use the vanilla attribute and component types.
	const damage = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes').ATTACK_DAMAGE
	// Select the component that holds the item's modifiers.
	const component = Java.loadClass('net.minecraft.core.component.DataComponents').ATTRIBUTE_MODIFIERS
	// Load the attribute modifier constructor.
	const Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
	// Start with the standard diamond hoe.
	const hoe = Item.of('minecraft:diamond_hoe')
	// Supply the modifier ID, amount and operation.
	const bonus = new Modifier('kubejs:power', 2, 'add_value')
	// Supply the attribute, modifier and equipment slot.
	const changed = hoe.get(component).withModifierAdded(damage, bonus, 'mainhand')
	// Write the changed component back onto this stack.
	hoe.set(component, changed)
	event.addTableModifier('minecraft:chests/simple_dungeon').addLoot(hoe)
})
```

## What it does

The chest contained a diamond hoe with a `kubejs:power` attack damage modifier of two. This checks the item component, not damage dealt in combat.

## Issues

> The LootJS `addAttributes` builder accepted the modifier but the resulting hoe lacked it. Writing the component on the stack before adding it to the loot table worked.
