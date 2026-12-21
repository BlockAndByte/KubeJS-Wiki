---
title: "Check an ingredient after recipe synchronization"
topic_id: core.client.synced-ingredient-tests
kind: guide
folders:
  - client_scripts
examples:
  - core.client.synced-ingredient-tests.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/synced-ingredient-tests.js`

> This client check needs six server recipes with IDs beginning with `kubejs:check_` and ending in `wildcard`, `mod`, `regex`, `creative_tab`, `custom` and `custom_predicate`. Each must use its corresponding filter as the first ingredient. A missing recipe makes `.get()` fail.

## Syntax

`manager.byKey(Utils.id('kubejs:check_' + name))`

Look up each synchronized recipe by ID. The log shows its name, first ingredient type, hoe match and apple match.

## Example

```javascript
// Check an ingredient after recipe synchronization.
const names = ['wildcard', 'mod', 'regex', 'creative_tab', 'custom', 'custom_predicate']
function inspect(manager) {
	names.forEach(name => {
		// Find this named server recipe.
		const recipe = manager.byKey(Utils.id('kubejs:check_' + name)).get()
		// Select its first ingredient.
		const i = recipe.ingredients.get(0)
		// Read its serialized type.
		const type = i.toJson().get('type').asString
		console.info(
			'' +
				[
					name,
					type,
					i.test(Item.of('minecraft:diamond_hoe')),
					i.test(Item.of('minecraft:apple'))
				].join('/')
		)
	})
}
let t = 0
// Wait for 45 ticks with a player and level.
ClientEvents.tick(event => {
	if (!Client.player || !Client.level) return
	if (++t === 45) {
		var Tabs = Java.loadClass('net.minecraft.world.item.CreativeModeTabs')
		// Check an ingredient after recipe synchronization.
		Tabs.tryRebuildTabContents(
			Client.level.enabledFeatures(),
			false,
			Client.level.registryAccess()
		)
		inspect(Client.level.recipeManager)
	}
})
```

## What it does

On a separate client, the wildcard and Minecraft namespace filters matched a diamond hoe and an apple. The diamond ID pattern and Tools and Utilities tab matched only the hoe. All six ingredient IDs reached the client. In a separate buffer check, the decoded ingredient matched a stick or diamond and rejected an apple. An empty ingredient remained empty.

## Issues

> `kubejs:custom` accepted both test items after synchronization. `kubejs:custom_predicate` accepted neither. Do not assume the server’s JavaScript callback is available to the client.
