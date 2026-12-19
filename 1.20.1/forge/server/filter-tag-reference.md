---
title: "Distinguish a tag reference from an item"
topic_id: core.server.filter-tag-reference
kind: guide
folders:
  - server_scripts
examples:
  - core.server.filter-tag-reference.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/filter-tag-reference.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	const F = Java.loadClass('dev.latvian.mods.kubejs.server.tag.TagEventFilter')
	const Ref = Java.loadClass('net.minecraft.util.ExtraCodecs$TagOrElementLocation')
	const id = Utils.id('minecraft:stick')
	const other = Utils.id('minecraft:carrot')
	const tag = Utils.id('minecraft:planks')
	// Distinguish a tag reference from an item.
	const a = F.of(event, 'minecraft:stick')
	// Distinguish a tag reference from an item.
	const b = F.of(event, '@minecraft')
	// Distinguish a tag reference from an item.
	const c = F.of(event, /stick$/)
	// Distinguish a tag reference from an item.
	const d = F.of(event, '#minecraft:planks')
	// Distinguish a tag reference from an item.
	const e = F.of(event, '')
	// Distinguish a tag reference from an item.
	const all = F.unwrap(event, [a, [d, e]])
	function result(f) {
		return [
			f.testElementId(id),
			f.testElementId(other),
			// Distinguish a tag reference from an item.
			f.testTagOrElementLocation(new Ref(id, false)),
			// Distinguish a tag reference from an item.
			f.testTagOrElementLocation(new Ref(tag, true))
		]
			.map(v => (v ? 1 : 0))
			.join('')
	}
	console.info('CORE1201 cases ' + [a, b, c, d, e, all].map(result).join('/') + ' END')
	console.info(
		'CORE1201 refs ' +
			[
				b.namespace(),
				c.pattern().pattern(),
				d.tag().id,
				all.filters().size(),
				all.unwrap().count(),
				a.unwrap().count()
			].join('/') +
			' END'
	)
})
```

## What it does

A filter for #minecraft:planks matched the tag reference itself. The namespace filter @minecraft matched the stick and carrot IDs. The pattern /stick$/ matched only the stick. Combining an item and tag filter retained both choices and ignored an empty filter.
