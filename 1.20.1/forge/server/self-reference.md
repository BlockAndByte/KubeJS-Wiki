---
title: "Check whether self returns the same object"
topic_id: core.server.self-reference
kind: guide
folders:
  - server_scripts
examples:
  - core.server.self-reference.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/self-reference.js`

## Syntax

`value.self()` can return the original object. Check that the method exists on the specific wrapper first.

## Example

```javascript
// Check whether self returns the same object.
ServerEvents.loaded(event => {
	// Get the running server.
	const s = event.server
	// Select the Overworld.
	const l = s.overworld()
	// Create the Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)

	// Build a stick stack.
	const stick = Item.of('minecraft:stick')
	// Collect the wrappers for comparison.
	const objects = [
		s,
		l,
		p,
		l.createEntity('minecraft:cow'),
		l.createEntity('minecraft:item_frame'),
		l.createEntity('minecraft:item'),
		l.createEntity('minecraft:arrow'),
		stick,
		stick.item,
		Ingredient.of('minecraft:stick'),
		Text.of('oak')
	]
	console.info(
		'server ' +
			objects.map(o => typeof o.self === 'function' && o.self() === o).join('/')
	)
})
```

## What it does

self() returned the original item stack, ingredient, text, server, level and tested entities. The raw item from the stick stack did not expose self(). The client, its level and its player also returned themselves. The diamond hoe stack returned itself. The underlying hoe and a basic custom item both reported `typeof item.self` as `undefined`.
