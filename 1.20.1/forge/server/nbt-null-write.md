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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/nbt-null-write.js`

```javascript
// Remove an NBT file.
ServerEvents.loaded(event => {
	const json = 'kubejs/temp-nullwrites.json'
	const nbt = 'kubejs/temp-nullwrites.dat'
	if (JsonIO.readJson(json) != null || NBTIO.read(nbt) != null)
		throw Error('Unexpected existing data')
	// Remove an NBT file.
	JsonIO.write(json, JsonIO.parseRaw('{"n":37}'))
	// Remove an NBT file.
	NBTIO.write(nbt, NBT.compoundTag({ n: 21 }))
	console.info(
		'CORE1201 created ' +
			[JsonIO.readJson(json).get('n').asInt, NBTIO.read(nbt).getInt('n')].join('/') +
			' END'
	)
	// Remove an NBT file.
	JsonIO.write(json, null)
	const other = NBTIO.read(nbt).getInt('n')
	// Remove an NBT file.
	NBTIO.write(nbt, null)
	// Remove an NBT file.
	JsonIO.write(json, null)
	// Remove an NBT file.
	NBTIO.write(nbt, null)
	console.info(
		'CORE1201 removed ' +
			[JsonIO.readJson(json) == null, other, NBTIO.read(nbt) == null].join('/') +
			' END'
	)
})
```

## What it does

NBTIO.write(path, null) deletes the file at that path. NBTIO.read then returned null. Repeating the deletion when the file was already absent caused no error.
