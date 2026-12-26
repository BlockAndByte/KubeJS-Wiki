---
title: Watch a directory for file changes
topic_id: addon.filesjs.watch-a-directory-for-file-changes
kind: guide
addon_id: filesjs
folders:
  - server_scripts
examples:
  - addon.filesjs.watch-a-directory-for-file-changes.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

## Syntax

`FilesJS.watchDirectory(directory, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `directory` | `dir` | Directory to monitor for changes. |
| `callback` | `path => { … }` | Receives file changes in the monitored directory. |

`FilesJS.watchDirectory(directory, callback)` supplies a changed path to the callback. The example schedules logging on the server thread.

## Example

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

## What it does

When you write the file, the callback receives its path.

## Issues

> On FilesJS 1.1.0, a watcher registered with an instance-relative path still reports changes after `stopWatching()` is called with that same path. No `fileWatchStopped` event is emitted in that case. Passing the same normalized absolute directory path inside the game instance to both `watchDirectory()` and `stopWatching()` produced the stop event in the test.
