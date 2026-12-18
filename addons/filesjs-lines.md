---
layout: wiki
title: "Read the last line of a file"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use a dedicated test file. Running this example again replaces that file.

```javascript
// Write two lines after the server loads.
ServerEvents.loaded(event => {
	// Keep the example file outside the script folders.
	const file = 'kubejs/pa_lines_58/in/lines.txt'
	FilesJS.ensureDirectoryExists('kubejs/pa_lines_58/in')
	FilesJS.writeLines(file, ['one', 'two'])
	FilesJS.appendLine(file, 'three')
	console.info(FilesJS.readLastLines(file, 1).get(0))
	console.info(FilesJS.searchInFile(file, 'two').size())
})
```

## What it does

The final line is three. One line contains the search term two. The returned list starts at index zero.
