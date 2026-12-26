---
title: "Write a JSON file"
topic_id: core.server.write-json
kind: guide
folders:
  - server_scripts
examples:
  - core.server.write-json.example1
---

Save this in `kubejs/server_scripts/write-json.js`. Start the server.

Reserve `kubejs/fruit.json` for this example. It replaces any existing file at that path.

## Syntax

`JsonIO.write(path, value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `value` | `raw` | Contents to write to the destination. |

Supply a path relative to the game directory and the JSON element to save.

## Example

```javascript
// Run when the server loads.
ServerEvents.loaded(event => {
	// Choose a file inside the KubeJS directory.
	const path='kubejs/fruit.json'
	// Parse the fruit name, count and stock list.
	const raw=JsonIO.parseRaw('{"fruit":"apple","count":3,"stock":[1,2]}')
	// Write the parsed object to the chosen path.
	JsonIO.write(path,raw)
})
```

## What it does

Each server start writes the apple count and stock list to `kubejs/fruit.json`.
