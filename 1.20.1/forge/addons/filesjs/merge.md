---
title: "Merge two text files"
topic_id: addon.filesjs.merge
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.merge.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_merge.js`

## Syntax

`FilesJS.mergeFiles(inputs, output)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `inputs` | `['kubejs/fruit-lists/first.txt', 'kubejs/fruit-lists/second.txt']` | Ordered list of files whose contents are combined. |
| `output` | `dir + 'both.txt'` | Destination file for the merged contents. |

`FilesJS.renameFile(oldPath, newPath)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `oldPath` | `dir + 'both.txt'` | Current path of the file. |
| `newPath` | `dir + 'fruit.txt'` | Path the file should have after renaming. |

`FilesJS.mergeFiles(inputs, output)` combines the listed paths in order. `FilesJS.renameFile(oldPath, newPath)` then renames the merged file.

## Example

```javascript
// Combine two lists of fruit when the server loads.
ServerEvents.loaded(event => {
	// Skip the example if its folder is already present.
	const dir = 'kubejs/fruit-lists/'
	if (FilesJS.exists(dir)) return
	FilesJS.createDirectory(dir)
	// Start with an empty text file.
	FilesJS.writeFile(dir + 'first.txt', '')
	console.info(FilesJS.isFileEmpty(dir + 'first.txt'))
	// Append apple to the first list.
	FilesJS.appendLine(dir + 'first.txt', 'apple')
	// Write pear to the second list.
	FilesJS.writeFile(dir + 'second.txt', 'pear')
	// Merge both input paths into one output file.
	FilesJS.mergeFiles(['kubejs/fruit-lists/first.txt', 'kubejs/fruit-lists/second.txt'], dir + 'both.txt')
	// Rename the output using its old and new paths.
	FilesJS.renameFile(dir + 'both.txt', dir + 'fruit.txt')
	// Collect nonempty lines in the order the callback receives them.
	const names = []
	// Read fruit.txt and pass each line to the callback.
	FilesJS.processLargeFile(dir + 'fruit.txt', line => {
		if (String(line).length > 0) names.push(line)
	})
	console.info(names.join('/') + '/' + FilesJS.exists(dir + 'both.txt'))
	// Print the checksum of the file containing pear.
	console.info(FilesJS.getFileMD5(dir + 'second.txt'))
	// Back up the original first list.
	FilesJS.backupFile(dir + 'first.txt')
})
```

## What it does

The first run creates `kubejs/fruit-lists`, logs the names in input order and backs up the first list under `kubejs/backups`. The old filename disappears after the rename. Use literal paths in the input array. Concatenating each path inside that array caused a Rhino `ConsString` cast error in FilesJS 1.3.
