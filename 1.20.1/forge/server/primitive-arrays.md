---
title: "Convert a Java array to a list"
topic_id: core.server.primitive-arrays
kind: guide
folders:
  - server_scripts
examples:
  - core.server.primitive-arrays.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/primitive-arrays.js`

## Syntax

`L.ofArray(array)` converts a Java array. The sample also selects `of` overloads by primitive type.

## Example

```javascript
// Convert a Java array to a list.
ServerEvents.loaded(event => {
	// Load list helpers.
	const L = Java.loadClass('dev.latvian.mods.kubejs.util.ListJS')
	function convert(t, v) {
		// Select the primitive array overload.
		const a = L['of(' + t + '[])'](v)
		return a.size() + ':' + a.get(0) + ',' + a.get(1)
	}
	// Prepare a tagged integer array.
	const tag = NBT.toTagCompound({ values: NBT.ia([6, 9]) })
	// Convert its values to a list.
	const list = L.ofArray(tag.getIntArray('values'))
	console.info(
		'integral ' +
			[
				// Convert a Java array to a list.
				convert('byte', [3, -2]),
				// Convert a Java array to a list.
				convert('short', [312, -8]),
				// Convert a Java array to a list.
				convert('int', [40000, -9]),
				// Convert a Java array to a list.
				convert('long', [45000, -21])
			].join('/')
	)
	console.info(
		'fraction ' +
			[
				// Convert a Java array to a list.
				convert('float', [1.25, 2.5]),
				// Convert a Java array to a list.
				convert('double', [2.25, -0.5]),
				// Convert a Java array to a list.
				convert('char', ['a', 'b'])
			].join('/')
	)
	console.info(
		'raw ' +
			[
				list.size(),
				list.get(1),
				L['of(java.lang.Object)'](list).size(),
				L.ofArray('abc') == null
			].join('/')
	)
})
```

## What it does

The `ListJS.of` overloads for byte, short, int, long, float, double and char arrays preserved the two tested entries in order. `ListJS.ofArray` also converted an NBT integer array and returned null for a string.
