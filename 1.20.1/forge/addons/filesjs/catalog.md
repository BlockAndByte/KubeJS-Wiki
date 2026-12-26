---
title: "Archive a directory of files"
topic_id: addon.filesjs.catalog
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.catalog.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_catalog.js`

## Syntax

`FilesJS.copyFiles(source, destination, pattern)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `source` | `source` | Source path to read before writing to the destination. |
| `destination` | `dir + 'export/'` | Where to put the result. |
| `pattern` | `'*.json'` | Pattern used to select matching entries. |

`FilesJS.createZip(source, archive)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `source` | `source` | Source path to read before writing to the destination. |
| `archive` | `dir + 'fruit.zip'` | Destination path of the ZIP file. |

`FilesJS.copyFiles(source, destination, pattern)` filters the exported files by name. `FilesJS.createZip(source, archive)` packs the whole source directory.

## Example

Start with no `kubejs/fruit-catalog` directory.

```javascript
// Create a small folder of examples when the server loads.
ServerEvents.loaded(event => {
	// Keep the sample files outside the active script folders.
	const dir = 'kubejs/fruit-catalog/'
	if (FilesJS.exists(dir)) return
	FilesJS.createDirectory(dir)
	// Use a separate directory for the source files.
	const source = dir + 'source/'
	FilesJS.createDirectory(source)
	// Save a JSON string at the specified path.
	FilesJS.saveJson(source + 'fruit.json', '{"count":3}')
	// Save a comment as an inactive script named notes.js.
	FilesJS.saveScript(source + 'notes', '// Fruit')
	// Count the top-level directories, source files and nested files.
	console.info(FilesJS.listDirectories(dir).size() + '/' + FilesJS.listFiles(source).size() + '/' + FilesJS.listFilesRecursively(dir).size())
	// Check the saved data and the script extension.
	console.info(JSON.parse(FilesJS.readFile(source + 'fruit.json')).count + '/' + FilesJS.readFile(source + 'notes.js').trim().endsWith('// Fruit'))
	// Copy only JSON files from source to the new export folder.
	FilesJS.copyFiles(source, dir + 'export/', '*.json')
	console.info(FilesJS.exists(dir + 'export/fruit.json') + '/' + FilesJS.exists(dir + 'export/notes.js'))
	// Archive the source directory in fruit.zip.
	FilesJS.createZip(source, dir + 'fruit.zip')
	console.info(FilesJS.getFileInfo(dir + 'fruit.zip').size > 0)
})
```

## What it does

The source folder contains two files. Only the JSON file reaches the export folder, while the ZIP contains both files. FilesJS adds a header and timestamp to the generated script. The example checks its last line.
