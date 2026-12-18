---
title: FilesJS
topic_id: addon.filesjs.overview
kind: addon
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.overview.example
section: Addons
---

Installed version `1.1.0` on Minecraft 26.1.2 NeoForge.

The example uses dedicated files inside the instance.

Folder `kubejs/server_scripts/`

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

## Copy, move, and rename files

Choose `copy(source, destination)` to keep the original, `move(source, destination)` to relocate it or `renameFile(source, destination)` to change its name. Supply the complete instance-relative path for each argument, including the destination directory when renaming.

`compareFiles(a, b)` and `getFileMD5(path)` matched for the source and its copy. `delete(path)` removed the test file.

## Read and append text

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

## Search, replace, and process text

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

The search finds two lines. The replacement changes both oak entries to spruce and leaves the birch entry intact. The callback receives each resulting line.

## Save JSON text

`FilesJS.saveJson(path, jsonText)` writes JSON supplied as a string. Reading and parsing the saved file returned the original item ID.

## List, copy, merge, and archive files

Use `createDirectory` for folders and `createFiles` for files. `listFiles`, `listDirectories`, `listFilesRecursively`, and `getFileInfo` reported the new entries and file size.

`copyFiles(source, destination, '*.txt')` copied the text file and skipped JSON. `mergeFiles(paths, output)` combined two text files. `createZip(directory, output)` created an archive whose text entry matched the source.

`saveScript(path, content)` appended the `.js` extension and wrote the supplied content with a generated header. `backupFile(path)` created a timestamped backup under `kubejs/backups/`.

## Watch a directory for file changes

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the dir text for use below.
	const dir = 'kubejs/filesjs-watch-example'
	// Get server from this event.
	const server = event.server
	FilesJS.ensureDirectoryExists(dir)
	// Path, change callback.
	FilesJS.watchDirectory(dir, path => {
		server.execute(() => console.info('Changed file ' + path))
	})
})
```

When you write the file, the callback receives its path.

## Watch for significant content changes

`FilesJS.watchContentChanges(path, 0.5)` monitors an existing file. Replacing all 16 characters caused `Files.fileContentChangedSignificantly` to return the new text.

## Schedule a backup

`FilesJS.scheduleBackup(path, 3)` makes a one-shot backup after three server ticks. The backup matched the source exactly and triggered `Files.fileBackupCreated`.

## Handle file and directory events

```javascript
Files.fileCreated(event => {
	console.info(event.path)
})
```

Use `createFiles` to trigger the creation event. You can also listen for `fileChanged`, `fileDeleted`, `fileCopied`, `fileMoved`, `fileRenamed`, `filesMerged`, `directoryCreated`, and `directoryDeleted` when those operations run.


## Issues

> On FilesJS 1.1.0, a watcher registered with an instance-relative path still reports changes after `stopWatching()` is called with that same path. No `fileWatchStopped` event is emitted in that case. Passing the same normalized absolute directory path inside the game instance to both `watchDirectory()` and `stopWatching()` produced the stop event in the test.

[Source repository](https://github.com/xiaoliziawa/Files-JS) · [All addons](../index.md)
