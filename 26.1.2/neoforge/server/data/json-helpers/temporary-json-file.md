---
title: Write and read a temporary JSON file
topic_id: core.server.temporary-json-file
kind: guide
folders:
  - server_scripts
examples:
  - core.server.temporary-json-file.example
section: Server scripts
related:
  - core.server.json-number
  - core.server.json-parse
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log. This example creates and deletes a temporary JSON file in the server script directory tree. Use a test world.

The script creates a file with a random name and deletes it during cleanup. Keep this path separate from any JSON file you want to keep.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`JsonIO.readJson(path)` Skip writing if the path already contains JSON.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Choose a new filename for each invocation.
	const path = 'kubejs/roundtrip_'+Java.loadClass('java.util.UUID').randomUUID()+'.json'
	// Prepare an object containing a list.
	const value = JsonIO.parseRaw('{"count":2,"name":"minecraft:diamond_hoe","flags":[true,false]}')
	// Skip writing if the path already contains JSON.
	const missing = JsonIO.readJson(path) == null
	console.info('RESULT jsonround.missing ' + missing)
	if (!missing) return
	try {
		// Path, data.
		JsonIO.write(path,value)
		// Read the saved object as a JSON tree.
		var json = JsonIO.readJson(path)
		console.info('RESULT jsonround.data ' + [json.get('flags').asJsonArray.size(),JsonIO.read(path).name].join('/'))
		console.info('RESULT jsonround.compact ' + [JsonIO.readString(path) === JsonIO.toString(value),JsonIO.readString(path).includes('\n')].join('/'))
		// Path, data.
		JsonIO.write(path,JsonIO.parseRaw('[1,2,3]'))
		console.info('RESULT jsonround.array ' + [JsonIO.readJson(path).asJsonArray.size(),JsonIO.readString(path)].join('/'))
	} finally {
		// Path, data.
		JsonIO.write(path,null)
	}
	console.info('RESULT jsonround.gone ' + (JsonIO.readJson(path) == null))
})
```

## What it does

The script reads the object and a compact JSON string, then replaces the file contents with an array. In the cleanup step, `JsonIO.write(path,null)` deletes the temporary file. The final read returns null. Only use this cleanup call for files you intend to delete.
