---
title: "Pass a different item to an inherited food check"
topic_id: addon.entityjs.pass-a-different-item-to-an-inherited-food-check
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.pass-a-different-item-to-an-inherited-food-check.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_pass-a-different-item-to-an-inherited-food-check.js`. Restart Minecraft.

## Syntax

`context.get(name)` looks up an argument. `context.superCall(stack)` runs the original method with the supplied item stack.

## Example

```javascript
// Let a custom pig accept apples as if they were carrots.
StartupEvents.registry('entity_type', event => {
	// Specify the ID, pig class and setup callback.
	const pig = event.createCustom('kubejs:orchard_pig', 'net.minecraft.world.entity.animal.Pig', builder => {})
	pig.setRendererFromType('minecraft:pig')
	// Supply the method signature and the override callback.
	pig.override('isFood(net.minecraft.world.item.ItemStack)', context => {
		// Get the name of the method’s only argument.
		const key = Array.from(context.args.keySet())[0]
		// Read the original item stack for this call.
		const stack = context.get(key)
		if (stack.id == 'minecraft:apple') return context.superCall(Item.of('minecraft:carrot'))
		return context.superCall(stack)
	})
})
```

## What it does

The vanilla pig accepted carrots and rejected apples. The custom pig accepted apples and rejected sticks. This changes a food check without replacing the held stack.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
