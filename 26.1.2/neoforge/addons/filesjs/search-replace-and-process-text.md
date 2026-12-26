---
title: Search, replace, and process text
topic_id: addon.filesjs.search-replace-and-process-text
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.search-replace-and-process-text.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`FilesJS.replaceInFile(path, search, replacement)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `search` | `'oak'` | Text to find in the file. |
| `replacement` | `'spruce'` | Text to write in place of each match. |

`FilesJS.processLargeFile(path, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `callback` | `line => { … }` | Processes data from the file as it is read. |

`FilesJS.replaceInFile(path, search, replacement)` substitutes spruce for oak. `FilesJS.processLargeFile(path, callback)` then passes each resulting line to the callback.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the path text for use below.
	const path = 'kubejs/filesjs-example.txt'
	// Path, lines.
	FilesJS.writeLines(path, ['oak log', 'oak planks', 'birch log'])
	// Path, search term.
	console.info(FilesJS.searchInFile(path, 'oak'))
	// Path, search, replace.
	FilesJS.replaceInFile(path, 'oak', 'spruce')
	// Path, line processor.
	FilesJS.processLargeFile(path, line => console.info(String(line)))
})
```

## What it does

The search finds two lines. The replacement changes both oak entries to spruce and leaves the birch entry intact. The callback receives each resulting line.
