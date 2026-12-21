---
title: "Format a type description"
topic_id: core.server.type-description
kind: guide
folders:
  - server_scripts
examples:
  - core.server.type-description.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/type-description.js`

## Syntax

`T.fixedArray(first, second)` describes an array with type information for each position.

## Example

```javascript
// Format a type description.
ServerEvents.loaded(event => {
	// Load type descriptions.
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	// Select the string type.
	const s = T.STRING
	// Select the numeric type.
	const n = T.NUMBER
	// Format a type description.
	const f = T.fixedArray(s, n)
	// Format a type description.
	const u = T.any(s, n, T.NULL)
	// Format a type description.
	const m = T.MAP.withGenerics(n, s)
	// Format a type description.
	const o = T.object(2).add('name', s).add('enabled', T.BOOLEAN, true)
	console.info(
		'values ' +
			[s.build(), s.asArray().build(), f.build(), u.build(), s.or(n).build()].join(
				'/'
			)
	)
	console.info(
		'maps ' +
			[
				m.build(),
				s.asMap(n).build(),
				n.asMap().build(),
				T.ANY.asMap() === T.ANY_MAP
			].join('/')
	)
	console.info(
		'obj ' +
			[
				o.build(),
				T.object().build(),
				o.types().size(),
				u.types().length,
				f.types().length,
				m.types().length
			].join('/')
	)
})
```

## What it does

Load dev.latvian.mods.kubejs.typings.desc.TypeDescJS with Java.loadClass. Calling build() on a fixed pair preserved the order of the types. A map of numbers used string keys by default. Object descriptions marked optional keys with a question mark. The three-argument `ObjectDescJS$Entry` constructor takes the key, value type and optional flag. It quoted `two-words` automatically. Passing `true` as the fourth argument forced quotes around `count`. For an object description called `shape`, `shape.asMap()` uses string keys. Use `shape.asMap(T.NUMBER)` with `T` set to the TypeDescJS class for numeric keys. Both forms preserve the object fields. The static factory also worked on `ObjectDescJS`. Calling `object()` gave an empty description, and `object(1)` accepted a field named `amount`. Passing a Java list to the ObjectDescJS constructor preserved the supplied list. Adding the amount field to the description added one entry to that same list. The optional number field `count` produced `{count?: number}`. Adding an array suffix retained the optional field. The entry’s optional flag also affected equality. The default description context returned java.lang.String, while its display variant returned String. String, Integer and null mapped to their respective description constants. A JavaWrapper created with a null manager exposed a loadClass method. Class loading through that wrapper remains untested.
