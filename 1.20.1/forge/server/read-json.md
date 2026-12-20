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

For a file named `kubejs/fruit.json`, `JsonIO.readJson(path)` returned a JSON element, `JsonIO.read(path)` provided map access and `JsonIO.readString(path)` returned the text. All three retained the apple entry.
