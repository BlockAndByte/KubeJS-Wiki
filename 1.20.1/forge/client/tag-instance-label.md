---
title: "Read a combined tag label"
topic_id: core.client.tag-instance-label
kind: guide
folders:
  - client_scripts
examples:
  - core.client.tag-instance-label.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/tag-instance-label.js`

## Syntax

`tag.toText()` builds a display label using the registries added to this tag instance.

## Example

```javascript
// Read a combined tag label.
let ticks = 0
// Wait for the client tick counter before inspecting the result.
ClientEvents.tick(event => {
	if (++ticks === 25) {
		var R = Java.loadClass('net.minecraft.core.registries.Registries')
		var T = Java.loadClass('dev.latvian.mods.kubejs.client.TagInstance')
		var tag = new T(Utils.id('minecraft:planks'))
		tag.registries.add(R.ITEM)
		tag.registries.add(R.BLOCK)
		tag.registries.add(R.ITEM)
		console.info('tag ' + tag.toText().string.trim())
		var K = Java.loadClass('dev.latvian.mods.kubejs.client.LangEventJS$Key')
		// Read a combined tag label.
		var a = new K('minecraft', 'en_us', 'item.minecraft.diamond_hoe')
		// Read a combined tag label.
		var b = new K('minecraft', 'en_us', 'item.minecraft.diamond_hoe')
		console.info(
			'key ' +
				[a.namespace(), a.lang(), a.key(), a.equals(b)].join('/')
		)
	}
})
```

## What it does

A `TagInstance` for `minecraft:planks` with the item and block registries produced `#minecraft:planks [item + block]` after trimming whitespace. Adding the item registry again did not duplicate the label.
