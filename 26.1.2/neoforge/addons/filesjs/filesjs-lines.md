---
title: Read the last line of a file
topic_id: addon.filesjs.filesjs-lines
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.filesjs-lines.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a dedicated test file. Running this example again replaces that file.

## Syntax

`FilesJS.readLastLines(file, count).get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `file` | `file` | File whose last lines should be read. |
| `count` | `1` | Number of lines to read back from the end of the file. |
| `key` | `0` | Selects the entry to read. |

`FilesJS.readLastLines(file, count)` returns the requested lines as a list. With a count of one, `.get(0)` reads the final line.

## Example

```javascript
// Write two lines after the server loads.
ServerEvents.loaded(event => {
	// Keep the example file outside the script folders.
	const file = 'kubejs/pa_lines_58/in/lines.txt'
	FilesJS.ensureDirectoryExists('kubejs/pa_lines_58/in')
	// Path, lines.
	FilesJS.writeLines(file, ['one', 'two'])
	// Path, line.
	FilesJS.appendLine(file, 'three')
	// File path, number of lines from the end.
	console.info(FilesJS.readLastLines(file, 1).get(0))
	// Path, search term.
	console.info(FilesJS.searchInFile(file, 'two').size())
})
```

## What it does

The final line is three. One line contains the search term two. The returned list starts at index zero.
