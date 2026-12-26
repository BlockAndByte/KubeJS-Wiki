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

Reserve `kubejs/fruit.json` for this example. It replaces any existing file at that path.

## Syntax

`JsonIO.readJson(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |

This example first writes the sample object. It compares the JSON element, map and text returned by the three readers.

## Example

```javascript
// Read JSON from disk.
ServerEvents.loaded(event => {
	// Choose the file used by all three readers.
	const path = 'kubejs/fruit.json'
	// Parse the fruit record as JSON.
	const raw = JsonIO.parseRaw('{"fruit":"apple","count":3,"stock":[1,2]}')
	// Make a separate object for editing.
	const copy = JsonIO.copy(raw)
	// Read JSON from disk.
	copy.addProperty('fruit', 'pear')
	// Read JSON from disk.
	JsonIO.write(path, raw)
	// Read a JSON element.
	const saved = JsonIO.readJson(path)
	// Read a map of fields.
	const record = JsonIO.read(path)
	// Read the file as text.
	const text = String(JsonIO.readString(path))
	// Parse the text again.
	const obj = JsonIO.parse(text)
	// Convert the saved element to an object.
	const nested = JsonIO.toObject(saved)
	// Read the stock values as an array.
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
