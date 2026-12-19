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

Look for `CORE1201` in the log to find the values printed by the script.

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
		'CORE1201 list ' +
			[data.getString('name'), list.size(), list.get(1).asString].join('/') +
			' END'
	)
	console.info(
		'CORE1201 types ' +
			[
				NBT.convertType(data.getType()) == NBT.COMPOUND_TYPE,
				NBT.convertType(list.getType()) == NBT.LIST_TYPE
			].join('/') +
			' END'
	)
	console.info('CORE1201 escape ' + [sb.toString()].join('/') + ' END')
})
```

## What it does

`NBT.quoteAndEscapeForJS(builder, text)` appended a quoted string to a Java `StringBuilder`. For text containing a double quote, the result used single quotes around the text.
