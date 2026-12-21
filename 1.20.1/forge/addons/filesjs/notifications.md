---
title: "Check file and directory notifications"
topic_id: addon.filesjs.notifications
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.notifications.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_notifications.js`

## Syntax

Register the `Files` listeners before creating `kubejs/fruit-events/`. The script skips the operations if this directory already exists.

## Example

Run once with no `kubejs/fruit-events` folder.

```javascript
// Track one notification per operation.
const seen = {}
let createdCount = 0
let changedCount = 0
// Log the first directoryCreated event for this example.
Files.directoryCreated(event => {
	if (String(event.path).includes('fruit-events') && !seen.directoryCreated) {
		seen.directoryCreated = true
		console.info('directoryCreated ' + event.type)
	}
})
// Log the first fileCreated event for this example.
Files.fileCreated(event => {
	createdCount++
	if (String(event.path).includes('fruit-events') && !seen.fileCreated) {
		seen.fileCreated = true
		console.info('fileCreated ' + event.type)
	}
})
// Log the first fileChanged event for this example.
Files.fileChanged(event => {
	changedCount++
	if (String(event.path).includes('fruit-events') && !seen.fileChanged) {
		seen.fileChanged = true
		console.info('fileChanged ' + event.type)
	}
})
// Log the first fileCopied event for this example.
Files.fileCopied(event => {
	if (String(event.path).includes('fruit-events') && !seen.fileCopied) {
		seen.fileCopied = true
		console.info('fileCopied ' + event.type)
	}
})
// Log the first fileMoved event for this example.
Files.fileMoved(event => {
	if (String(event.path).includes('fruit-events') && !seen.fileMoved) {
		seen.fileMoved = true
		console.info('fileMoved ' + event.type)
	}
})
// Log the first fileRenamed event for this example.
Files.fileRenamed(event => {
	if (String(event.path).includes('fruit-events') && !seen.fileRenamed) {
		seen.fileRenamed = true
		console.info('fileRenamed ' + event.type)
	}
})
// Log the first filesMerged event for this example.
Files.filesMerged(event => {
	if (String(event.path).includes('fruit-events') && !seen.filesMerged) {
		seen.filesMerged = true
		console.info('filesMerged ' + event.type)
	}
})
// Log the first fileDeleted event for this example.
Files.fileDeleted(event => {
	if (String(event.path).includes('fruit-events') && !seen.fileDeleted) {
		seen.fileDeleted = true
		console.info('fileDeleted ' + event.type)
	}
})
// Log the first directoryDeleted event for this example.
Files.directoryDeleted(event => {
	if (String(event.path).includes('fruit-events') && !seen.directoryDeleted) {
		seen.directoryDeleted = true
		console.info('directoryDeleted ' + event.type)
	}
})
// Work only in a new demonstration folder.
ServerEvents.loaded(event => {
	// Leave any existing data alone.
	const dir = 'kubejs/fruit-events/'
	if (FilesJS.exists(dir)) return
	FilesJS.createDirectory(dir)
	// Write apple into a new file.
	FilesJS.writeFile(dir + 'first.txt', 'apple')
	console.info('first ' + FilesJS.exists(dir + 'first.txt') + '/' + createdCount + '/' + changedCount)
	// Replace its contents with pear.
	FilesJS.writeFile(dir + 'first.txt', 'pear')
	console.info('second ' + createdCount + '/' + changedCount)
	// Copy the first file to a second path.
	FilesJS.copy(dir + 'first.txt', dir + 'second.txt')
	// Move the copy to a temporary path.
	FilesJS.move(dir + 'second.txt', dir + 'temp.txt')
	// Give the temporary file its final name.
	FilesJS.renameFile(dir + 'temp.txt', dir + 'last.txt')
	// Combine both input files into one output file.
	FilesJS.mergeFiles(['kubejs/fruit-events/first.txt', 'kubejs/fruit-events/last.txt'], dir + 'combined.txt')
	FilesJS.delete(dir + 'last.txt')
	FilesJS.createDirectory(dir + 'empty')
	FilesJS.delete(dir + 'empty')
})
```

## What it does

Watch the log for each type of notification. The first write creates the file, but sends `fileChanged` instead of `fileCreated`. The second write sends a second change. The copy, move, rename, merge, file deletion and directory changes each reach their own listener.

## Check file creation, content and access

Call `FilesJS.exists(path)` before and after writing. The check distinguished a new file from a rewrite. Concurrent writers can change the result.

Call `FilesJS.searchInFile` for matching lines or read and compare text every few server ticks. The search returned one matching line before the rewrite and zero afterward. The length check counted characters, not bytes.

Catch the exception around `FilesJS.readFile`. Reading a test directory as a file produced a Windows access error. The script caught it and read a file inside that directory. FilesJS still logged the error.

## Issues

> FilesJS 1.3 checks whether the file exists after writing it. Even the first write sends `fileChanged` instead of `fileCreated`.
