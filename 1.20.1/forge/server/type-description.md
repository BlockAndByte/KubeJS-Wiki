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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/type-description.js`

```javascript
// Format a type description.
ServerEvents.loaded(event => {
	const T = Java.loadClass('dev.latvian.mods.kubejs.typings.desc.TypeDescJS')
	const s = T.STRING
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
		'CORE1201 values ' +
			[s.build(), s.asArray().build(), f.build(), u.build(), s.or(n).build()].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 maps ' +
			[
				m.build(),
				s.asMap(n).build(),
				n.asMap().build(),
				T.ANY.asMap() === T.ANY_MAP
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 obj ' +
			[
				o.build(),
				T.object().build(),
				o.types().size(),
				u.types().length,
				f.types().length,
				m.types().length
			].join('/') +
			' END'
	)
})
```

## What it does

Load dev.latvian.mods.kubejs.typings.desc.TypeDescJS with Java.loadClass. Calling build() on a fixed pair preserved the order of the types. A map of numbers used string keys by default. Object descriptions marked optional keys with a question mark.
