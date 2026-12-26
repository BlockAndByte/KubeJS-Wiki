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

Reserve `kubejs/fruit.json` for this example. It replaces any existing file at that path.

## Syntax

`JsonIO.copy(raw)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `raw` | `raw` | Source JSON value to duplicate. |

Copy the parsed JSON element before changing a field on the copy. The script writes the original object to disk.

## Example

```javascript
// Copy a JSON object.
ServerEvents.loaded(event => {
	// Choose the file used by all three readers.
	const path = 'kubejs/fruit.json'
	// Parse the fruit record as JSON.
	const raw = JsonIO.parseRaw('{"fruit":"apple","count":3,"stock":[1,2]}')
	// Make a separate object for editing.
	const copy = JsonIO.copy(raw)
	// Copy a JSON object.
	copy.addProperty('fruit', 'pear')
	// Copy a JSON object.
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

Changing `fruit` to `pear` on the copy leaves `apple` in both the original object and the file.
