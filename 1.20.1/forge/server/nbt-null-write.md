---
title: "Remove an NBT file"
topic_id: core.server.nbt-null-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-null-write.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/nbt-null-write.js`

Use unused paths. The script creates and deletes `kubejs/temp-nullwrites.json` and `kubejs/temp-nullwrites.dat`.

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

`NBTIO.write(path, null)` deletes the file at the supplied path.

## Example

```javascript
// Remove an NBT file.
ServerEvents.loaded(event => {
	// Select the temporary JSON path.
	const json = 'kubejs/temp-nullwrites.json'
	// Choose a separate NBT path.
	const nbt = 'kubejs/temp-nullwrites.dat'
	if (JsonIO.readJson(json) != null || NBTIO.read(nbt) != null)
		throw Error('Unexpected existing data')
	// Remove an NBT file.
	JsonIO.write(json, JsonIO.parseRaw('{"n":37}'))
	// Remove an NBT file.
	NBTIO.write(nbt, NBT.compoundTag({ n: 21 }))
	console.info(
		'created ' +
			[JsonIO.readJson(json).get('n').asInt, NBTIO.read(nbt).getInt('n')].join('/')
	)
	// Remove an NBT file.
	JsonIO.write(json, null)
	// Verify that deleting the JSON file left the NBT value intact.
	const other = NBTIO.read(nbt).getInt('n')
	// Remove an NBT file.
	NBTIO.write(nbt, null)
	// Remove an NBT file.
	JsonIO.write(json, null)
	// Remove an NBT file.
	NBTIO.write(nbt, null)
	console.info(
		'removed ' +
			[JsonIO.readJson(json) == null, other, NBTIO.read(nbt) == null].join('/')
	)
})
```

## What it does

NBTIO.write(path, null) deletes the file at that path. NBTIO.read then returned null. Repeating the deletion when the file was already absent caused no error.
