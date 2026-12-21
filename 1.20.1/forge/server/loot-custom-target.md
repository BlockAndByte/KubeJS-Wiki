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

`kubejs/server_scripts/loot-custom-target.js`

## Syntax

`table.customId` changes the target ID within the table type’s directory. Use a disposable world. The check replaces the block at `0 80 0` with a chest and leaves air there.

## Example

```javascript
// Keep a block's original loot table.
function rename(id) {
	return table => {
		table.customId = Utils.id(id)
		table.addPool(pool => pool.addItem('minecraft:diamond_hoe'))
	}
}
// Give the pig table a new ID.
ServerEvents.entityLootTables(event =>
	// Keep a block's original loot table.
	event.addEntity('minecraft:pig', rename('kubejs:pork'))
)
// Keep a block's original loot table.
ServerEvents.blockLootTables(event => event.addBlock('minecraft:dirt', rename('kubejs:soil')))
// Check the new tables on startup.
ServerEvents.loaded(event => {
	// Get the server.
	const s = event.server
	// Keep a block's original loot table.
	const b = s.overworld().getBlock(0, 80, 0)
	b.set('minecraft:chest')
	// Read the temporary chest inventory.
	const inv = b.inventory
	function check(id) {
		// Run the loot command and record its result.
		const n = s.runCommandSilent('loot replace block 0 80 0 container.0 loot ' + id)
		console.info(
			'' + id + ' ' + [n, inv.getStackInSlot(0).id].join('/')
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
