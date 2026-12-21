---
title: "Choose a numeric NBT type"
topic_id: core.server.nbt-numbers
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-numbers.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/nbt-numbers.js`

Reserve `kubejs/audit-compound.dat` for this script. It writes to that file on server load, even when you are only checking NBT types.

## Syntax

`NBT.intTag(value)` creates an integer tag. Compare the numeric constructors using `getId()`.

## Example

```javascript
// Choose a numeric NBT type.
ServerEvents.loaded(event => {
	// Prepare the named compound.
	const data = NBT.compoundTag({ name: 'Oak' })
	// Select the sample file.
	const path = 'kubejs/audit-compound.dat'
	// Check whether data already exists.
	const missing = NBTIO.read(path) == null
	// Store the integer under the specified key.
	data.putInt('value', 42)
	// Choose a numeric NBT type.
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

The constructors `byteTag`, `shortTag`, `intTag`, `longTag`, `floatTag` and `doubleTag` on NBT returned type IDs 1 through 6 in order. The corresponding short names are `b`, `s`, `i`, `l`, `f` and `d`. The separate `NBT.stringTag('x')` returned type ID 8.
