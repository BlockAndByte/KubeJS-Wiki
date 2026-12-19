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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/primitive-arrays.js`

```javascript
// Convert a Java array to a list.
ServerEvents.loaded(event => {
	const L = Java.loadClass('dev.latvian.mods.kubejs.util.ListJS')
	function convert(t, v) {
		const a = L['of(' + t + '[])'](v)
		return a.size() + ':' + a.get(0) + ',' + a.get(1)
	}
	const tag = NBT.toTagCompound({ values: NBT.ia([6, 9]) })
	const list = L.ofArray(tag.getIntArray('values'))
	console.info(
		'CORE1201 integral ' +
			[
				// Convert a Java array to a list.
				convert('byte', [3, -2]),
				// Convert a Java array to a list.
				convert('short', [312, -8]),
				// Convert a Java array to a list.
				convert('int', [40000, -9]),
				// Convert a Java array to a list.
				convert('long', [45000, -21])
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 fraction ' +
			[
				// Convert a Java array to a list.
				convert('float', [1.25, 2.5]),
				// Convert a Java array to a list.
				convert('double', [2.25, -0.5]),
				// Convert a Java array to a list.
				convert('char', ['a', 'b'])
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 raw ' +
			[
				list.size(),
				list.get(1),
				L['of(java.lang.Object)'](list).size(),
				L.ofArray('abc') == null
			].join('/') +
			' END'
	)
})
```

## What it does

The `ListJS.of` overloads for byte, short, int, long, float, double and char arrays preserved the two tested entries in order. `ListJS.ofArray` also converted an NBT integer array and returned null for a string.
