---
title: Check the order of inscriber ingredients
topic_id: addon.schema-js.schemajs-inscriber-slots
kind: guide
addon_id: schema-js
folders:
  - server_scripts
examples:
  - addon.schema-js.schemajs-inscriber-slots.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

With AE2 installed, use the vanilla diamond hoe recipe as a read-only context. This checks the SchemaJS ingredient helper directly.

## Syntax

`slots.wrap(context, inputs)` places two entries in the top and middle slots. [AppliedJS](../appliedjs/appliedjs-slots.md) uses the middle and bottom for its two-argument helper.

## Example

```javascript
// Use a loaded recipe without editing it.
ServerEvents.recipes(event => {
	// Run the check once for the vanilla diamond hoe.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, recipe => {
		// Read ingredients in the current recipe context.
		const Context = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeScriptContext$Impl')
		// The package name really is spelled compoment in SchemaJS 1.8.0.
		const slots = Java.loadClass('com.benbenlaw.schemajs.kubejs.ae2.compoment.InscriberIngredientsComponent').INSTANCE
		// A two-entry list fills the top and middle slots.
		// Context, input data.
		const inputs = slots.wrap(new Context(recipe), ['minecraft:diamond', 'minecraft:iron_ingot'])
		console.info('Top and middle only ' + (inputs.top().present && inputs.middle().test(Item.of('minecraft:iron_ingot')) && inputs.bottom().empty))
	})
})
```

## What it does

The log confirms a top ingredient and an iron ingot in the middle, with the bottom empty. One entry fills the middle. Three entries fill top, middle and bottom in order. This check does not add an inscriber recipe.
