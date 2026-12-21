---
title: "Match items from a creative tab"
topic_id: core.client.creative-tab-ingredient
kind: guide
folders:
  - client_scripts
examples:
  - core.client.creative-tab-ingredient.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/creative-tab-ingredient.js`

Join a world promptly. The example needs a loaded level on client tick 40.

## Syntax

`IngredientHelper.creativeTab(tab)`

Pass the populated creative tab. Compare `test(stack)` with the IDs in `itemIds`.

## Example

```javascript
// Match items from a creative tab.
let ticks = 0
// Build the tab on tick 40 and check its items.
ClientEvents.tick(event => {
	ticks++
	if (ticks === 40) {
		var Tabs = Java.loadClass('net.minecraft.world.item.CreativeModeTabs')
		var Reg = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
		// Match items from a creative tab.
		Tabs.tryRebuildTabContents(
			Client.level.enabledFeatures(),
			false,
			Client.level.registryAccess()
		)
		var tab = Reg.CREATIVE_MODE_TAB.get(Utils.id('minecraft:tools_and_utilities'))
		var ing = IngredientHelper.creativeTab(tab)
		console.info(
			'creative ' +
				[
					ing.test(Item.of('minecraft:diamond_hoe')),
					ing.test(Item.of('minecraft:apple')),
					ing.itemIds.contains('minecraft:diamond_hoe')
				].join('/')
		)
	}
})
```

## What it does

Once the client built the tools and utilities tab, `IngredientHelper.creativeTab(tab)` matched the diamond hoe and rejected an apple. Its `itemIds` included the diamond hoe. This check used the client tab contents.
