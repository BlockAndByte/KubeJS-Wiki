---
title: "Display a tag shared by registries"
topic_id: core.client.tag-instance
kind: guide
folders:
  - client_scripts
examples:
  - core.client.tag-instance.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/tag-instance.js`

```javascript
// Display a tag shared by registries.
let t = 0
ClientEvents.tick(event => {
	if (++t === 24) {
		var Static = Java.loadClass(
			'dev.latvian.mods.kubejs.item.ItemTooltipEventJS$StaticTooltipHandlerFromLines'
		)
		var Dynamic = Java.loadClass(
			'dev.latvian.mods.kubejs.item.ItemTooltipEventJS$StaticTooltipHandlerFromJSWrapper'
		)
		var Tag = Java.loadClass('dev.latvian.mods.kubejs.client.TagInstance')
		var Reg = Java.loadClass('net.minecraft.core.registries.Registries')
		var rows = new (Java.loadClass('java.util.ArrayList'))()
		var lines = new (Java.loadClass('java.util.ArrayList'))()
		lines.add(Text.of('Garden'))
		var one = new Static(lines)
		var count = 0
		var two = new Dynamic((stack, advanced, text) => {
			count++
			text.add(advanced ? 'Details' : 'Basic')
		})
		// Display a tag shared by registries.
		one.tooltip(Item.empty, false, rows)
		// Display a tag shared by registries.
		two.tooltip(Item.empty, false, rows)
		console.info('CORE1201 skip ' + [rows.size(), count].join('/') + ' END')
		var hoe = Item.of('minecraft:diamond_hoe')
		// Display a tag shared by registries.
		one.tooltip(hoe, false, rows)
		// Display a tag shared by registries.
		two.tooltip(hoe, true, rows)
		console.info(
			'CORE1201 rows ' +
				[rows.size(), rows.get(0).string, rows.get(1).string, count].join('/') +
				' END'
		)
		var tag = new Tag(Utils.id('minecraft:logs'))
		tag.registries.add(Reg.ITEM)
		tag.registries.add(Reg.BLOCK)
		tag.registries.add(Reg.ITEM)
		console.info('CORE1201 tags ' + String(tag.toText().string).trim() + ' END')
	}
})
```

## What it does

TagInstance.toText displayed `#minecraft:logs [item + block]` after the item and block registries were added. Adding the item registry again did not duplicate it.
