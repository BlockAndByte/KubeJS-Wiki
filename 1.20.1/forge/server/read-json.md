---
title: "Read JSON from disk"
topic_id: core.server.read-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-json.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/read-json.js`

```javascript
// Read JSON from disk.
ServerEvents.loaded(event => {
	const path = 'kubejs/fruit.json'
	const raw = JsonIO.parseRaw('{"fruit":"apple","count":3,"stock":[1,2]}')
	const copy = JsonIO.copy(raw)
	// Read JSON from disk.
	copy.addProperty('fruit', 'pear')
	// Read JSON from disk.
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

For a file named `kubejs/fruit.json`, `JsonIO.readJson(path)` returned a JSON element, `JsonIO.read(path)` provided map access and `JsonIO.readString(path)` returned the text. All three retained the apple entry.
