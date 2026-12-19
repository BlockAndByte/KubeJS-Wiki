---
title: "Check tooltip handling for empty stacks"
topic_id: core.client.tooltip-empty
kind: guide
folders:
  - client_scripts
examples:
  - core.client.tooltip-empty.example1
---

Load this client script before joining the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/tooltip-empty.js`

```javascript
// Check tooltip handling for empty stacks.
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
		// Check tooltip handling for empty stacks.
		one.tooltip(Item.empty, false, rows)
		// Check tooltip handling for empty stacks.
		two.tooltip(Item.empty, false, rows)
		console.info('CORE1201 skip ' + [rows.size(), count].join('/') + ' END')
		var hoe = Item.of('minecraft:diamond_hoe')
		// Check tooltip handling for empty stacks.
		one.tooltip(hoe, false, rows)
		// Check tooltip handling for empty stacks.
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

The static and callback tooltip handlers skipped an empty stack. For a diamond hoe, the advanced callback appended Details after the existing Garden line.
