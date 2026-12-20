---
title: "Copy a JSON object"
topic_id: core.server.copy-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.copy-json.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/copy-json.js`

```javascript
// Copy a JSON object.
ServerEvents.loaded(event => {
	const path = 'kubejs/fruit.json'
	const raw = JsonIO.parseRaw('{"fruit":"apple","count":3,"stock":[1,2]}')
	const copy = JsonIO.copy(raw)
	// Copy a JSON object.
	copy.addProperty('fruit', 'pear')
	// Copy a JSON object.
	JsonIO.write(path, raw)
	const saved = JsonIO.readJson(path)
	const record = JsonIO.read(path)
	const text = String(JsonIO.readString(path))
	const obj = JsonIO.parse(text)
	const nested = JsonIO.toObject(saved)
	const arr = JsonIO.toArray(raw.get('stock'))
	console.info(
		'file ' +
			[saved.get('fruit').asString, record.get('fruit'), text.includes('apple')].join(
				'/'
			)
	)
	console.info(
		'copy ' +
			[raw.get('fruit').asString, copy.get('fruit').asString].join('/')
	)
	console.info(
		'convert ' +
			[
				obj.count,
				nested.count,
				arr.size(),
				JsonIO.toPrimitive(JsonIO.primitiveOf('abc'))
			].join('/')
	)
	console.info(
		'format ' +
			[
				String(JsonIO.toString(saved)).includes('apple'),
				String(JsonIO.toPrettyString(saved)).includes('\n')
			].join('/')
	)
})
```

## What it does

Changing the fruit field of `JsonIO.copy(raw)` to pear left the original fruit set to apple. The JSON hash helpers returned bytes and a base-36 string. The original object and its copy returned the same string. The server class filter rejected direct loading of the Java byte array output stream.
