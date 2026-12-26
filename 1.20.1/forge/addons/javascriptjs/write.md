---
title: "Write a script to a file"
topic_id: addon.javascriptjs.write
kind: guide
addon_id: javascriptjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.javascriptjs.write.example1
---

Requires [JavaScriptJS 1.0.1](https://modrinth.com/mod/javascriptjs/version/fK7QpiD4).

`kubejs/server_scripts/javascriptjs_write.js`

## Syntax

`JSIO.write(file, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `file` | `file` | File to write to. |
| `lines` | `['// Fruit', 'console.info("apple")']` | Text lines to display. |

`JSIO.read(file).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `file` | `file` | File to read from. |
| `key` | `1` | Selects the entry to read. |

`JSIO.write(file, lines)` writes the supplied lines. Reserve `kubejs/export/orchard/example.js` for this example. `JSIO.read(file).get(1)` selects the second line.

## Example

Use a fresh path if the output file already exists.

```javascript
// Store a script as text outside the active script folders.
ServerEvents.loaded(event => {
	// Keep this file in the export directory.
	const file = 'kubejs/export/orchard/example.js'
	// Give the destination path and the two source lines to write.
	JSIO.write(file, ['// Fruit', 'console.info("apple")'])
	console.info(JSIO.read(file).get(1))
})
```

## What it does

The server writes two lines to a file in the export directory and reads back the second line.

## Issues

> `JSIO.isAllowed(file)` returned false for this path even though the write, read and delete operations succeeded.
