---
title: "Read a compressed NBT file"
topic_id: core.server.nbtio-read
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbtio-read.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/nbtio-read.js`

Reserve `kubejs/audit-compound.dat` for this script. It writes to that file on server load, even when you are only checking NBT types.

## Syntax

`NBTIO.read(path)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `path` | Location of the resource or file. |

`NBTIO.read(path)` reads the saved compound. The initial null check only succeeds if the file is absent.

## Example

```javascript
// Read a compressed NBT file.
ServerEvents.loaded(event => {
	// Prepare the named compound.
	const data = NBT.compoundTag({ name: 'Oak' })
	// Select the sample file.
	const path = 'kubejs/audit-compound.dat'
	// Check whether data already exists.
	const missing = NBTIO.read(path) == null
	// Store the integer under the specified key.
	data.putInt('value', 42)
	// Read a compressed NBT file.
	NBTIO.write(path, data)
	// Read back the saved compound.
	const copy = NBTIO.read(path)
	// Create a list of two strings.
	const list = NBT.listTag(['stick', 'coal'])
	// Create an empty compound.
	const blank = NBT.compoundTag()
	// Build an integer array.
	const a = NBT.intArrayTag([2, 4])
	// Build a long array.
	const b = NBT.longArrayTag([6, 8])
	// Build a byte array.
	const d = NBT.byteArrayTag([10, 12])
	console.info(
		'file ' +
			[missing, copy.getString('name'), copy.getInt('value'), blank.isEmpty()].join(
				'/'
			)
	)
	console.info(
		'list ' +
			[
				list.size(),
				list.getString(1),
				NBT.listTag().size(),
				NBT.toTagList(['a', 'b']).size()
			].join('/')
	)
	console.info(
		'arrays ' +
			[
				a.getId(),
				b.getId(),
				d.getId(),
				NBT.ia([1]).getId(),
				NBT.la([1]).getId(),
				NBT.ba([1]).getId()
			].join('/')
	)
	console.info(
		'values ' +
			[
				NBT.byteTag(1).getId(),
				NBT.shortTag(2).getId(),
				NBT.intTag(3).getId(),
				NBT.longTag(4).getId(),
				NBT.floatTag(5).getId(),
				NBT.doubleTag(6).getId(),
				NBT.stringTag('x').getId()
			].join('/')
	)
	console.info(
		'short ' +
			[
				NBT.b(1).getId(),
				NBT.s(2).getId(),
				NBT.i(3).getId(),
				NBT.l(4).getId(),
				NBT.f(5).getId(),
				NBT.d(6).getId()
			].join('/')
	)
})
```

## What it does

`NBTIO.read('kubejs/audit-compound.dat')` returned null before the file existed. After writing the compound, `getString('name')` returned Oak and `getInt('value')` returned 42.
