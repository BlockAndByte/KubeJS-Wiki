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

`kubejs/server_scripts/type-buffer.js`

## Syntax

`type.build(buffer)` appends the type description to an existing text buffer.

## Example

```javascript
// Append a type description to a buffer.
ServerEvents.loaded(event => {
	// Load type descriptions.
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	// Load a text buffer.
	const B = Java.loadClass('java.lang.StringBuilder')
	// Start the output with a prefix.
	const out = new B('types:')
	// Select the string type.
	const s = T.STRING
	// Select the numeric type.
	const n = T.NUMBER
	// Collect types for rendering.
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
	console.info('text ' + String(out))
})
```

## What it does

Pass a Java `StringBuilder` to `type.build(buffer)` to keep the existing text and append the description. Primitive, array, fixed tuple, map, union and object descriptions all worked. Add your own separators between calls.
