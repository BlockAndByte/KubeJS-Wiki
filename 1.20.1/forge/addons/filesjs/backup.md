---
title: "Back up a file immediately"
topic_id: addon.filesjs.backup
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.backup.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_backup.js`

## Syntax

`FilesJS.scheduleBackup(path, delay)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `delay` | `0` | Time to wait before running the callback. |

`FilesJS.scheduleBackup(path, delay)` takes the source file and a delay. Use `0` for an immediate backup. The example skips a source file that already exists.

## Example

```javascript
// Log the event raised when a backup is created.
Files.fileBackupCreated(event => {
	console.info('backup/' + event.type)
})
// Create a sample file and request an immediate backup.
ServerEvents.loaded(event => {
	// Keep existing files intact.
	const path = 'kubejs/fruit-backup.txt'
	if (FilesJS.exists(path)) return
	// Write the word apple to the sample file.
	FilesJS.writeFile(path, 'apple')
	// Back up the sample now with a delay of zero.
	FilesJS.scheduleBackup(path, 0)
})
```

## What it does

A delay of zero creates a timestamped copy of the file under `kubejs/backups`. The backup contains `apple` and the log shows `backup/backup_created`. This example checks only the zero setting.
