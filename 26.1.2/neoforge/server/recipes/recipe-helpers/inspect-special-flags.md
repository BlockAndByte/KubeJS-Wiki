---
title: Check special recipe flags by serializer
topic_id: core.server.inspect-special-flags
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inspect-special-flags.example
section: Server scripts
related:
  - core.server.recipe-namespace
  - core.server.guide-matches-group
  - core.server.recipe-original-glass
  - core.server.recipe-changed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`manager.isSpecial(recipe)` checks a local manager. Supply a serializer ID to `addSpecialFlag` or a namespace to `addSpecialMod`. Both the pickaxe and glass recipes must be present.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`manager.isSpecial(r)` Print one digit per recipe in the same order.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the special recipe manager.
	const Manager = Java.loadClass('dev.latvian.mods.kubejs.recipe.special.SpecialRecipeSerializerManager')
	// Find the recipe registry.
	const R = Java.loadClass('net.minecraft.core.registries.Registries')
	// Load the key constructor.
	const Key = Java.loadClass('net.minecraft.resources.ResourceKey')
	// Look up a vanilla recipe by ID.
	// Key.create: registry, resource ID. ID.of: resource name, default to kubejs (true) or minecraft (false).
	const load = id => event.server.recipeManager.byKey(Key.create(R.RECIPE,ID.of('minecraft:'+id,false))).get().value()
	// Choose a shaped recipe.
	const pick = load('diamond_pickaxe')
	// Choose a smelting recipe.
	const tank = load('glass')
	// Keep the test separate from the global manager.
	const manager = new Manager()
	// Print one digit per recipe in the same order.
	const flags = () => [pick,tank].map(r => manager.isSpecial(r) ? 1 : 0).join('')
	console.info('RESULT specialflags.base ' + flags())
	manager.addSpecialFlag('minecraft:diamond_pickaxe')
	console.info('RESULT specialflags.id ' + flags())
	manager.addSpecialFlag('minecraft:crafting_shaped')
	console.info('RESULT specialflags.serializer ' + flags())
	manager.addSpecialMod('minecraft')
	console.info('RESULT specialflags.namespace ' + flags())
	manager.ignoreSpecialFlag('minecraft:crafting_shaped')
	console.info('RESULT specialflags.override ' + flags())
	manager.ignoreSpecialMod('minecraft')
	console.info('RESULT specialflags.ignore ' + flags())
	manager.addSpecialMod('minecraft')
	manager.reset()
	console.info('RESULT specialflags.reset ' + flags())
})
```

## What it does

The first digit represents the pickaxe and the second represents glass. The recipe ID leaves both at 0. Flagging the shaped serializer changes the first digit. The Minecraft namespace changes both. A later override can clear one flag, and reset restores both original values.
