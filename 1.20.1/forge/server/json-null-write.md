---
title: "Remove a JSON file"
topic_id: core.server.json-null-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.json-null-write.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/json-null-write.js`

Use unused file names. This example writes and deletes both `kubejs/temp-nullwrites.json` and `kubejs/temp-nullwrites.dat`.

## Syntax

`JsonIO.write(path, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `json` | Location of the resource or file. |
| `data` | `JsonIO.parseRaw('{"n":37}')` | Data supplied to the call. |

`NBTIO.write(path, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `nbt` | Location of the resource or file. |
| `data` | `NBT.compoundTag({ n: 21 })` | Data supplied to the call. |

Pass the file path and `null` to remove a file. The script also checks the corresponding NBT operation.

## Example

```javascript
// Remove a JSON file.
ServerEvents.loaded(event => {
	// Choose a temporary JSON file.
	const json = 'kubejs/temp-nullwrites.json'
	// Use a separate path for NBT.
	const nbt = 'kubejs/temp-nullwrites.dat'
	if (JsonIO.readJson(json) != null || NBTIO.read(nbt) != null)
		throw Error('Unexpected existing data')
	// Remove a JSON file.
	JsonIO.write(json, JsonIO.parseRaw('{"n":37}'))
	// Remove a JSON file.
	NBTIO.write(nbt, NBT.compoundTag({ n: 21 }))
	console.info(
		'created ' +
			[JsonIO.readJson(json).get('n').asInt, NBTIO.read(nbt).getInt('n')].join('/')
	)
	// Remove a JSON file.
	JsonIO.write(json, null)
	// Check the NBT value after deleting the JSON file.
	const other = NBTIO.read(nbt).getInt('n')
	// Remove a JSON file.
	NBTIO.write(nbt, null)
	// Remove a JSON file.
	JsonIO.write(json, null)
	// Remove a JSON file.
	NBTIO.write(nbt, null)
	console.info(
		'removed ' +
			[JsonIO.readJson(json) == null, other, NBTIO.read(nbt) == null].join('/')
	)
})
```

## What it does

JsonIO.write(path, null) deletes the file at that path. It does not store a JSON null value. A subsequent JsonIO.readJson(path) returned null. Repeating the write on the missing file caused no error.
