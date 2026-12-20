---
title: "Read back a temporary CSV file"
topic_id: addon.kubejs-csv.temporary-file
kind: guide
addon_id: kubejs-csv
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-csv.temporary-file.example1
---

Requires [KubeJS CSV 1.0.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-csv/files/6985835).

`kubejs/server_scripts/kubejs-csv_temporary-file.js`

## What it does

The first player to join triggers a round trip through `kubejs/fruit-example.csv`. The log shows `apple/pear/5` and then `true` because reading a missing file returns `null`. Use a fresh filename. The script removes the file it creates.

```javascript
// Try a temporary CSV file when a player joins.
PlayerEvents.loggedIn(event => {
	// Leave an existing file alone.
	const path = 'kubejs/fruit-example.csv'
	if (CsvIO.read(path) != null) return
	// Write two records to the new file at this path.
	CsvIO.write(path, [{ item: 'apple', count: 3 }, { item: 'pear', count: 2 }])
	// Read the saved rows and add their counts.
	const rows = CsvIO.read(path)
	console.info(rows[0].item + '/' + rows[1].item + '/' + (rows[0].count + rows[1].count))
	// Delete the temporary file and check that it is gone.
	CsvIO.delete(path)
	console.info(CsvIO.read(path) == null)
})
```
