---
title: "Format a JSON object"
topic_id: core.server.format-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.format-json.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/format-json.js`

```javascript
// Format a JSON object.
ServerEvents.loaded(event => {
	const path = 'kubejs/fruit.json'
	const raw = JsonIO.parseRaw('{"fruit":"apple","count":3,"stock":[1,2]}')
	const copy = JsonIO.copy(raw)
	// Format a JSON object.
	copy.addProperty('fruit', 'pear')
	// Format a JSON object.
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

Use `JsonIO.toString(saved)` for a compact string or `JsonIO.toPrettyString(saved)` to insert line breaks. Both accepted a JSON element read from disk. `JsonIO.of` converted an object containing a number, a boolean and an array into JSON. Passing an existing JSON element returned the same element.
