---
title: "Work with text files"
topic_id: addon.filesjs.text-files
kind: guide
addon_id: filesjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.filesjs.text-files.example1
---

Requires [FilesJS 1.3](https://modrinth.com/mod/filesjs/version/E3cCzPpn).

`kubejs/server_scripts/filesjs_text-files.js`

Use an empty `kubejs/export/fruit/` directory. This script writes to `items.txt` and `moved.txt` and deletes `copy.txt`.

## Syntax

`FilesJS.copy(source, destination)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `source` | `path` | Source path to read before writing to the destination. |
| `destination` | `copy` | Where to put the result. |

`FilesJS.move(source, destination)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `source` | `copy` | Source path to read before writing to the destination. |
| `destination` | `moved` | Where to put the result. |

`FilesJS.replaceInFile(path, oldText, newText)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `moved` | Location of the resource or file. |
| `oldText` | `'pear'` | Text to find in the file. |
| `newText` | `'grape'` | Text to write in place of each match. |

`FilesJS.copy(source, destination)` keeps the original. `FilesJS.move(source, destination)` relocates the copy. `FilesJS.replaceInFile(path, oldText, newText)` edits the moved file.

## Example

```javascript
// Schedule the file checks after server startup.
ServerEvents.loaded(event => {
	// Wait 25 ticks before running the file operations.
	event.server.scheduleInTicks(25, () => {
		// Send each result to the log.
		const log = value => console.info(value)
		// Keep the files together in the export folder.
		const dir = 'kubejs/export/fruit/'
		// Name the original list.
		const path = dir + 'items.txt'
		// Name the temporary copy.
		const copy = dir + 'copy.txt'
		// Choose where to move the copy.
		const moved = dir + 'moved.txt'
		FilesJS.ensureDirectoryExists(dir)
		// Write apple to the target file.
		FilesJS.writeFile(path, 'apple')
		// Append pear on a new line to that file.
		FilesJS.appendFile(path, '\npear')
		// Replace the newline with a slash in the log.
		log('read ' + FilesJS.readFile(path).trim().replace('\n','/'))
		// Copy the source file to copy.txt.
		FilesJS.copy(path, copy)
		// Compare the original with the copy.
		log('copy ' + FilesJS.exists(copy) + '/' + FilesJS.compareFiles(path, copy))
		// Move copy.txt to moved.txt.
		FilesJS.move(copy, moved)
		log('move ' + FilesJS.exists(copy) + '/' + FilesJS.exists(moved))
		// In moved.txt, replace pear with grape.
		FilesJS.replaceInFile(moved, 'pear', 'grape')
		log('edit ' + FilesJS.readLines(moved).toArray().join('/'))
		// Search moved.txt for grape and read its last line.
		log('search ' + FilesJS.searchInFile(moved, 'grape').size() + '/' + FilesJS.readLastLines(moved, 1).get(0))
		// Write red and blue as separate lines to copy.txt.
		FilesJS.writeLines(copy, ['red', 'blue'])
		log('lines ' + FilesJS.readLines(copy).toArray().join('/'))
		FilesJS.delete(copy)
		log('delete ' + FilesJS.exists(copy))
	})
})
```

## What it does

The example writes two lines, copies the file and moves the copy. It changes pear to grape only in the moved file and checks the last line. It then writes and deletes a second copy.
