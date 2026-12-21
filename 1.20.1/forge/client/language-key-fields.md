---
title: "Read the parts of a language key"
topic_id: core.client.language-key-fields
kind: guide
folders:
  - client_scripts
examples:
  - core.client.language-key-fields.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/language-key-fields.js`

## Syntax

`new K(namespace, language, key)` identifies a translation. The first log line is a separate tag check. Look for the line beginning with `key`.

## Example

```javascript
// Read the parts of a language key.
let ticks = 0
// Inspect a tag and compare two translation keys at tick 25.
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
		// Read the parts of a language key.
		var a = new K('minecraft', 'en_us', 'item.minecraft.diamond_hoe')
		// Read the parts of a language key.
		var b = new K('minecraft', 'en_us', 'item.minecraft.diamond_hoe')
		console.info(
			'key ' +
				[a.namespace(), a.lang(), a.key(), a.equals(b)].join('/')
		)
	}
})
```

## What it does

A `LangEventJS$Key` exposed the namespace through `namespace()`, the language through `lang()` and the translation key through `key()`. Two keys built with `minecraft`, `en_us` and `item.minecraft.diamond_hoe` compared equal.
