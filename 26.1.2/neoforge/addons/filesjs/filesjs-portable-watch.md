---
title: Stop a directory watcher
topic_id: addon.filesjs.filesjs-portable-watch
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.filesjs-portable-watch.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Edit an existing file in the `watch_example` folder under kubejs during the first 120 server ticks (about six seconds at 20 ticks per second) after a player joins a freshly loaded world.

## Syntax

`FilesJS.watchDirectory(path, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `String(path)` | Location of the resource or file. |
| `callback` | `changed => { … }` | Receives file changes in the monitored directory. |

`FilesJS.stopWatching(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `String(path)` | Location of the resource or file. |

`FilesJS.watchDirectory(path, callback)` starts the watcher. Pass the same path from `listDirectories` to `FilesJS.stopWatching(path)` after 120 server ticks.

## Example

```javascript
// Watch a folder once per script load.
let watching = false

// Listen for changes for six seconds.
PlayerEvents.tick(event => {
	if (watching) return
	watching = true
	// Create a folder for the files you want to monitor.
	const folder = 'kubejs/watch_example'
	if (!FilesJS.exists(folder)) FilesJS.createDirectory(folder)
	// Keep the native path so the stop request matches the watcher.
	const path = FilesJS.listDirectories('kubejs').toArray().find(dir => /[\\/]watch_example$/.test(String(dir)))
	if (!path) return
	// Path, change callback.
	FilesJS.watchDirectory(String(path), changed => console.info('Watched file changed'))
	// Stop after 120 server ticks.
	// Ticks, callback.
	event.server.scheduleInTicks(120, () => {
		FilesJS.stopWatching(String(path))
		console.info('Watch window ended')
	})
})
```

## What it does

The watcher reports modifications during the first 120 server ticks. The stop request uses the native path returned by the directory listing. Later edits produced no new callbacks.

Use the same normalized path for both calls. In the [relative path test](filesjs.md#issues), callbacks continued after the stop request and the stop event count stayed at zero.
