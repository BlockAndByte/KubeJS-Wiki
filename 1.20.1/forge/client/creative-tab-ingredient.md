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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/creative-tab-ingredient.js`

```javascript
// Match items from a creative tab.
let ticks = 0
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
			'CORE1201 creative ' +
				[
					ing.test(Item.of('minecraft:diamond_hoe')),
					ing.test(Item.of('minecraft:apple')),
					ing.itemIds.contains('minecraft:diamond_hoe')
				].join('/') +
				' END'
		)
	}
})
```

## What it does

Once the client built the tools and utilities tab, `IngredientHelper.creativeTab(tab)` matched the diamond hoe and rejected an apple. Its `itemIds` included the diamond hoe. This check used the client tab contents.
