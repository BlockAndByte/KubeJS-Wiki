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

Look for `CORE1201` in the log to find the values printed by the script.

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
		'CORE1201 file ' +
			[saved.get('fruit').asString, record.get('fruit'), text.includes('apple')].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 copy ' +
			[raw.get('fruit').asString, copy.get('fruit').asString].join('/') +
			' END'
	)
	console.info(
		'CORE1201 convert ' +
			[
				obj.count,
				nested.count,
				arr.size(),
				JsonIO.toPrimitive(JsonIO.primitiveOf('abc'))
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 format ' +
			[
				String(JsonIO.toString(saved)).includes('apple'),
				String(JsonIO.toPrettyString(saved)).includes('\n')
			].join('/') +
			' END'
	)
})
```

## What it does

Changing the fruit field of `JsonIO.copy(raw)` to pear left the original fruit set to apple. The JSON hash helpers returned bytes and a base-36 string. The original object and its copy returned the same string. The server class filter rejected direct loading of the Java byte array output stream.
