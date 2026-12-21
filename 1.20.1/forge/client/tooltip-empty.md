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

`kubejs/client_scripts/tooltip-empty.js`

## Syntax

`handler.tooltip(stack, advanced, rows)` passes a stack, display mode and output list. Compare the empty stack with the hoe.

## Example

```javascript
// Check tooltip handling for empty stacks.
let t = 0
// Wait for the client tick counter before inspecting the result.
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
		console.info('skip ' + [rows.size(), count].join('/'))
		var hoe = Item.of('minecraft:diamond_hoe')
		// Check tooltip handling for empty stacks.
		one.tooltip(hoe, false, rows)
		// Check tooltip handling for empty stacks.
		two.tooltip(hoe, true, rows)
		console.info(
			'rows ' +
				[rows.size(), rows.get(0).string, rows.get(1).string, count].join('/')
		)
		var tag = new Tag(Utils.id('minecraft:logs'))
		tag.registries.add(Reg.ITEM)
		tag.registries.add(Reg.BLOCK)
		tag.registries.add(Reg.ITEM)
		console.info('tags ' + String(tag.toText().string).trim())
	}
})
```

## What it does

The static and callback tooltip handlers skipped an empty stack. For a diamond hoe, the advanced callback appended Details after the existing Garden line.
