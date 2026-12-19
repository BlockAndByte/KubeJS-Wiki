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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/client_scripts/language-key-fields.js`

```javascript
// Read the parts of a language key.
let ticks = 0
ClientEvents.tick(event => {
	if (++ticks === 25) {
		var R = Java.loadClass('net.minecraft.core.registries.Registries')
		var T = Java.loadClass('dev.latvian.mods.kubejs.client.TagInstance')
		var tag = new T(Utils.id('minecraft:planks'))
		tag.registries.add(R.ITEM)
		tag.registries.add(R.BLOCK)
		tag.registries.add(R.ITEM)
		console.info('CORE1201 tag ' + tag.toText().string.trim() + ' END')
		var K = Java.loadClass('dev.latvian.mods.kubejs.client.LangEventJS$Key')
		// Read the parts of a language key.
		var a = new K('minecraft', 'en_us', 'item.minecraft.diamond_hoe')
		// Read the parts of a language key.
		var b = new K('minecraft', 'en_us', 'item.minecraft.diamond_hoe')
		console.info(
			'CORE1201 key ' +
				[a.namespace(), a.lang(), a.key(), a.equals(b)].join('/') +
				' END'
		)
	}
})
```

## What it does

A `LangEventJS$Key` exposed the namespace through `namespace()`, the language through `lang()` and the translation key through `key()`. Two keys built with `minecraft`, `en_us` and `item.minecraft.diamond_hoe` compared equal.
