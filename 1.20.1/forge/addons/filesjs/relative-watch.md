---
title: "Check whether a directory watcher stopped"
topic_id: addon.filesjs.relative-watch
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.relative-watch.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_relative-watch.js`

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.loaded` fires. |

Runs when the server finishes loading.

The example reads `event.type` from the callback parameter.

## Example

Run this diagnostic only in a disposable session. Exit the game after testing to release the watcher.

```javascript
// Count changes to a file in a disposable test folder.
let changes = 0
let stops = 0
// Count stop notifications.
Files.fileWatchStopped(event => {
	if (event.type == 'watch_stopped') stops++
})
// Demonstrate the relative path issue in an isolated world.
ServerEvents.loaded(event => {
	// Only create the example if the directory is new.
	const dir = 'kubejs/watch-relative'
	if (FilesJS.exists(dir)) return
	FilesJS.createDirectory(dir)
	// Write the initial item to a file in this directory.
	FilesJS.writeFile(dir + '/item.txt', 'apple')
	// Register a callback for changes to item.txt in this folder.
	FilesJS.watchDirectory(dir, path => {
		if (String(path).endsWith('item.txt')) changes++
	})
	// Modify the watched file after 20 ticks.
	event.server.scheduleInTicks(20, () => {
		// Replace apple with pear.
		FilesJS.writeFile(dir + '/item.txt', 'pear')
	})
	// Check for a callback after 80 ticks and request a stop.
	event.server.scheduleInTicks(80, () => {
		console.info('before/' + (changes > 0))
		FilesJS.stopWatching(dir)
		changes = 0
	})
	// Modify the file again after 110 ticks.
	event.server.scheduleInTicks(110, () => {
		// Replace pear with stick.
		FilesJS.writeFile(dir + '/item.txt', 'stick')
	})
	// Check for another callback and a stop event after 170 ticks.
	event.server.scheduleInTicks(170, () => {
		console.info('after/' + (changes > 0) + '/' + stops)
	})
})
```

## What it does

The log shows `before/true` followed by `after/true/0`. With this relative path, `stopWatching` leaves the callback active and no stop event arrives.

## Stop checking a file safely

Read the text periodically and compare it with the previous value.

Use an enabled flag to skip further reads in the tick callback. Polling every five ticks saw one change and ignored a later write after polling stopped. Short-lived changes can be missed.

## Issues

> In FilesJS 1.3, stopping a relative path left the watcher running. With a canonical directory path, stopping the watcher produced `ClosedWatchServiceException`. With the canonical path, `fileWatchStopped` did fire, but the watcher thread failed.
