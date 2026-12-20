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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/synced-ingredient-tests.js`

```javascript
// Check an ingredient after recipe synchronization.
const names = ['wildcard', 'mod', 'regex', 'creative_tab', 'custom', 'custom_predicate']
function inspect(manager) {
	names.forEach(name => {
		const recipe = manager.byKey(Utils.id('kubejs:check_' + name)).get()
		const i = recipe.ingredients.get(0)
		const type = i.toJson().get('type').asString
		console.info(
			'CORE1201 ' +
				[
					name,
					type,
					i.test(Item.of('minecraft:diamond_hoe')),
					i.test(Item.of('minecraft:apple'))
				].join('/') +
				' END'
		)
	})
}
let t = 0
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

`kubejs:custom` accepted both test items after synchronization. `kubejs:custom_predicate` accepted neither. Do not assume the server’s JavaScript callback is available to the client.
