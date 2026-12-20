---
title: "Quote text for JavaScript"
topic_id: core.server.nbt-quote-js
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-quote-js.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/nbt-quote-js.js`

```javascript
// Quote text for JavaScript.
ServerEvents.loaded(event => {
	const tag = NBT.compoundTag({ name: 'apple', values: ['east', 'west'] })
	const data = tag.copy()
	const sb = new (Java.loadClass('java.lang.StringBuilder'))()
	// Quote text for JavaScript.
	NBT.quoteAndEscapeForJS(sb, 'a"b')
	const list = NBT.toTagCollection(data.get('values'))
	console.info(
		'list ' +
			[data.getString('name'), list.size(), list.get(1).asString].join('/')
	)
	console.info(
		'types ' +
			[
				NBT.convertType(data.getType()) == NBT.COMPOUND_TYPE,
				NBT.convertType(list.getType()) == NBT.LIST_TYPE
			].join('/')
	)
	console.info('escape ' + [sb.toString()].join('/'))
})
```

## What it does

`NBT.quoteAndEscapeForJS(builder, text)` appended a quoted string to a Java `StringBuilder`. For text containing a double quote, the result used single quotes around the text.
