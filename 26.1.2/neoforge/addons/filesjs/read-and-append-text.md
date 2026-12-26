---
title: Read and append text
topic_id: addon.filesjs.read-and-append-text
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.read-and-append-text.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`FilesJS.writeFile(path, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `text` | `'torch'` | Contents to write to the file. |

`FilesJS.appendFile(path, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `text` | `' and coal'` | Text to append to the file. |

`FilesJS.writeFile(path, text)` replaces the contents. `FilesJS.appendFile(path, text)` adds text at the end.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the path text for use below.
	const path = 'kubejs/addon-example.txt'
	// Path, content.
	FilesJS.writeFile(path, 'torch')
	// Path, content.
	FilesJS.appendFile(path, ' and coal')
	if (!FilesJS.isFileEmpty(path)) console.info(FilesJS.readFile(path))
})
```

## What it does

The example rewrites its own text file and reads back `torch and coal`. Use `readLastLines(path, count)` to read the final lines of a file.
