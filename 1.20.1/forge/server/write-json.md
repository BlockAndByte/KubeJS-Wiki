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

This writes an apple count and a stock list to `kubejs/fruit.json` each time the server starts. It replaces any existing file at that path. An in-memory resource generator added the .json extension. The compact object `{"n":5}` used seven bytes.
