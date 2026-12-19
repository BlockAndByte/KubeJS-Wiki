---
title: "Keep a block's original loot table"
topic_id: core.server.loot-custom-target
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-custom-target.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/loot-custom-target.js`

```javascript
// Keep a block's original loot table.
function rename(id) {
	return table => {
		table.customId = Utils.id(id)
		table.addPool(pool => pool.addItem('minecraft:diamond_hoe'))
	}
}
ServerEvents.entityLootTables(event =>
	// Keep a block's original loot table.
	event.addEntity('minecraft:pig', rename('kubejs:pork'))
)
// Keep a block's original loot table.
ServerEvents.blockLootTables(event => event.addBlock('minecraft:dirt', rename('kubejs:soil')))
ServerEvents.loaded(event => {
	const s = event.server
	// Keep a block's original loot table.
	const b = s.overworld().getBlock(0, 80, 0)
	b.set('minecraft:chest')
	const inv = b.inventory
	function check(id) {
		const n = s.runCommandSilent('loot replace block 0 80 0 container.0 loot ' + id)
		console.info(
			'CORE1201 ' + id + ' ' + [n, inv.getStackInSlot(0).id].join('/') + ' END'
		)
		// Keep a block's original loot table.
		inv.setStackInSlot(0, Item.empty)
	}
	check('kubejs:entities/pork')
	check('kubejs:blocks/soil')
	check('minecraft:blocks/dirt')
	b.set('minecraft:air')
})
```

## What it does

Set customId in the addBlock callback to create a separate table under blocks/. The new table returned a diamond hoe while the original dirt table still returned dirt. The same field in addEntity put the new table under entities/.
