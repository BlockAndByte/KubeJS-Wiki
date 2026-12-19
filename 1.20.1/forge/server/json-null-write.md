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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/json-null-write.js`

```javascript
// Remove a JSON file.
ServerEvents.loaded(event => {
	const json = 'kubejs/temp-nullwrites.json'
	const nbt = 'kubejs/temp-nullwrites.dat'
	if (JsonIO.readJson(json) != null || NBTIO.read(nbt) != null)
		throw Error('Unexpected existing data')
	// Remove a JSON file.
	JsonIO.write(json, JsonIO.parseRaw('{"n":37}'))
	// Remove a JSON file.
	NBTIO.write(nbt, NBT.compoundTag({ n: 21 }))
	console.info(
		'CORE1201 created ' +
			[JsonIO.readJson(json).get('n').asInt, NBTIO.read(nbt).getInt('n')].join('/') +
			' END'
	)
	// Remove a JSON file.
	JsonIO.write(json, null)
	const other = NBTIO.read(nbt).getInt('n')
	// Remove a JSON file.
	NBTIO.write(nbt, null)
	// Remove a JSON file.
	JsonIO.write(json, null)
	// Remove a JSON file.
	NBTIO.write(nbt, null)
	console.info(
		'CORE1201 removed ' +
			[JsonIO.readJson(json) == null, other, NBTIO.read(nbt) == null].join('/') +
			' END'
	)
})
```

## What it does

JsonIO.write(path, null) deletes the file at that path. It does not store a JSON null value. A subsequent JsonIO.readJson(path) returned null. Repeating the write on the missing file caused no error.
