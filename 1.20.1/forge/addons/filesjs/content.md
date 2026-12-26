---
title: "Detect a large change in a file"
topic_id: addon.filesjs.content
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.content.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_content.js`

## Syntax

`FilesJS.watchContentChanges(path, threshold)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `threshold` | `0.1` | Threshold the watcher uses to detect a content change. |

`FilesJS.watchContentChanges(path, threshold)` watches the selected file. This check uses a threshold of `0.1` and logs the result 100 ticks after setup.

## Example

```javascript
// Record the first significant change in a separate folder.
let received = false
Files.fileContentChangedSignificantly(event => {
	if (event.type == 'content_changed_significantly') received = true
})
// Change a small file after registering a watcher.
ServerEvents.loaded(event => {
	// Use a new folder to isolate this watch.
	const dir = 'kubejs/watch-fruit'
	if (FilesJS.exists(dir)) return
	FilesJS.createDirectory(dir)
	// Use one text file for both writes.
	const path = dir + '/item.txt'
	// Start the file with apple.
	FilesJS.writeFile(path, 'apple')
	// Monitor this path with a change threshold of 0.1.
	FilesJS.watchContentChanges(path, 0.1)
	// Replace the original text after 20 ticks.
	event.server.scheduleInTicks(20, () => {
		// Write a longer item ID into the watched file.
		FilesJS.writeFile(path, 'minecraft:diamond_pickaxe')
	})
	// Allow another 80 ticks for notification.
	event.server.scheduleInTicks(100, () => {
		console.info('content/' + received)
	})
})
```

## What it does

The replacement triggers `fileContentChangedSignificantly` at the tested threshold. The log shows `content/true`. Use a disposable test session and close the game afterwards because the watcher can stay active.
