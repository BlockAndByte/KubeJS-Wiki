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

## What it does

The example writes two lines, copies the file and moves the copy. It changes pear to grape only in the moved file and checks the last line. It then writes and deletes a second copy. Use an empty kubejs/export/fruit directory because the example overwrites items.txt, moved.txt and copy.txt.

```javascript
ServerEvents.loaded(event => {
	// Wait 25 ticks before running the file operations.
	event.server.scheduleInTicks(25, () => {
		const log = value => console.info(value)
		const dir = 'kubejs/export/fruit/'
		const path = dir + 'items.txt'
		const copy = dir + 'copy.txt'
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
