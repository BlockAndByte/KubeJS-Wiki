---
title: Create a directory and write a text file
topic_id: addon.filesjs.create-a-directory-and-write-a-text-file
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.overview.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`FilesJS.writeLines(path, lines)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `lines` | `['minecraft:torch', 'minecraft:stick']` | Text lines to display. |

`FilesJS.appendLine(path, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `text` | `'minecraft:coal'` | Text to append to the file. |

`FilesJS.writeLines(path, lines)` writes the supplied list to the file. Use `FilesJS.appendLine(path, text)` to add another line.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the dir text for use below.
	const dir = 'kubejs/addon_example'
	// Read path for use below.
	const path = dir + '/materials.txt'
	FilesJS.ensureDirectoryExists(dir)
	// Path, lines.
	FilesJS.writeLines(path, ['minecraft:torch', 'minecraft:stick'])
	// Path, line.
	FilesJS.appendLine(path, 'minecraft:coal')
	if (FilesJS.exists(path)) console.info(FilesJS.readLines(path))
})
```

## What it does

Creates the example directory, writes two lines, appends a third, and reads them back. Each server start rewrites the example file.
