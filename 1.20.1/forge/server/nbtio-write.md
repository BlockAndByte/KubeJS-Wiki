---
title: "Save a compressed NBT file"
topic_id: core.server.nbtio-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbtio-write.example1
---

Save this in `kubejs/server_scripts/nbtio-write.js`. Start the server.

Reserve `kubejs/audit-compound.dat` for this script. It writes to that file on server load, even when you are only checking NBT types.

## Syntax

`NBTIO.write(path, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |
| `data` | `data` | Data supplied to the call. |

`NBTIO.write(path, data)` saves the compound at the specified game-relative path.

## Example

```javascript
// Write the file when the server loads.
ServerEvents.loaded(event => {
	// Create a compound with a name field.
	const data=NBT.compoundTag({name:'Oak'})
	// Choose a file in the kubejs directory.
	const path='kubejs/audit-compound.dat'
	// Set the value field to the integer 42.
	data.putInt('value',42)
	// Write the compound to the chosen path.
	NBTIO.write(path,data)
})
```

## What it does

The file stored a name of Oak and an integer value of 42. This example writes a file on server startup. Use a separate path for data you want to keep.
