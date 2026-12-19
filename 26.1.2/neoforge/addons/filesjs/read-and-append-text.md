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

The example rewrites its own text file and reads back `torch and coal`. Use `readLastLines(path, count)` to read the final lines of a file.
