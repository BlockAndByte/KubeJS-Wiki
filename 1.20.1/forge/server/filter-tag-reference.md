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

`kubejs/server_scripts/filter-tag-reference.js`

## Syntax

`F.of(event, filter)` builds a filter for an item ID, namespace, pattern or tag reference.

## Example

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	// Load the tag filter class.
	const F = Java.loadClass('dev.latvian.mods.kubejs.server.tag.TagEventFilter')
	// Load the tag or element reference type.
	const Ref = Java.loadClass('net.minecraft.util.ExtraCodecs$TagOrElementLocation')
	// Choose a matching item.
	const id = Utils.id('minecraft:stick')
	// Compare with a different item.
	const other = Utils.id('minecraft:carrot')
	// Prepare a tag identifier.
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
	console.info('cases ' + [a, b, c, d, e, all].map(result).join('/'))
	console.info(
		'refs ' +
			[
				b.namespace(),
				c.pattern().pattern(),
				d.tag().id,
				all.filters().size(),
				all.unwrap().count(),
				a.unwrap().count()
			].join('/')
	)
})
```

## What it does

A filter for #minecraft:planks matched the tag reference itself. The namespace filter @minecraft matched the stick and carrot IDs. The pattern /stick$/ matched only the stick. Combining an item and tag filter retained both choices and ignored an empty filter.
