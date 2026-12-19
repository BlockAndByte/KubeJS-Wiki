---
title: "Append a type description to a buffer"
topic_id: core.server.type-buffer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.type-buffer.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/type-buffer.js`

```javascript
// Append a type description to a buffer.
ServerEvents.loaded(event => {
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	const B = Java.loadClass('java.lang.StringBuilder')
	const out = new B('types:')
	const s = T.STRING
	const n = T.NUMBER
	const types = [
		s,
		s.asArray(),
		// Append a type description to a buffer.
		T.fixedArray(s, n),
		n.asMap(),
		s.or(n),
		// Append a type description to a buffer.
		T.object().add('name', s)
	]
	types.forEach(t => {
		t.build(out)
		out.append(';')
	})
	console.info('CORE1201 text ' + String(out) + ' END')
})
```

## What it does

Pass a Java `StringBuilder` to `type.build(buffer)` to keep the existing text and append the description. Primitive, array, fixed tuple, map, union and object descriptions all worked. Add your own separators between calls.
