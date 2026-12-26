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

## Syntax

`CsvIO.read(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |

`CsvIO.write(path, rows)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `rows` | `[{ item: 'apple', count: 3 }, { item: 'pear', count: 2 }]` | Records to write as CSV rows. |

`CsvIO.delete(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |

Reserve `kubejs/fruit-example.csv` for this check. On login, `CsvIO.read(path)` checks for existing rows. If the result is `null`, `CsvIO.write(path, rows)` saves the two records and `CsvIO.delete(path)` removes the file after the readback.

## Example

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

## What it does

Each login can run the check again because the script deletes its temporary file. The log shows `apple/pear/5` and then `true` when the final read returns `null`.
