---
title: "Choose an NBT array type"
topic_id: core.server.nbt-array
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-array.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/nbt-array.js`

```javascript
// Choose an NBT array type.
ServerEvents.loaded(event => {
	const data = NBT.compoundTag({ name: 'Oak' })
	const path = 'kubejs/audit-compound.dat'
	const missing = NBTIO.read(path) == null
	// Pass the key and integer value.
	data.putInt('value', 42)
	// Choose an NBT array type.
	NBTIO.write(path, data)
	const copy = NBTIO.read(path)
	const list = NBT.listTag(['stick', 'coal'])
	const blank = NBT.compoundTag()
	const a = NBT.intArrayTag([2, 4])
	const b = NBT.longArrayTag([6, 8])
	const d = NBT.byteArrayTag([10, 12])
	console.info(
		'CORE1201 file ' +
			[missing, copy.getString('name'), copy.getInt('value'), blank.isEmpty()].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 list ' +
			[
				list.size(),
				list.getString(1),
				NBT.listTag().size(),
				NBT.toTagList(['a', 'b']).size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 arrays ' +
			[
				a.getId(),
				b.getId(),
				d.getId(),
				NBT.ia([1]).getId(),
				NBT.la([1]).getId(),
				NBT.ba([1]).getId()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 values ' +
			[
				NBT.byteTag(1).getId(),
				NBT.shortTag(2).getId(),
				NBT.intTag(3).getId(),
				NBT.longTag(4).getId(),
				NBT.floatTag(5).getId(),
				NBT.doubleTag(6).getId(),
				NBT.stringTag('x').getId()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 short ' +
			[
				NBT.b(1).getId(),
				NBT.s(2).getId(),
				NBT.i(3).getId(),
				NBT.l(4).getId(),
				NBT.f(5).getId(),
				NBT.d(6).getId()
			].join('/') +
			' END'
	)
})
```

## What it does

Use `NBT.byteArrayTag([10, 12])` for type 7, `NBT.intArrayTag([2, 4])` for type 11 or `NBT.longArrayTag([6, 8])` for type 12. The matching shortcuts are `NBT.ba()`, `NBT.ia()` and `NBT.la()` with the same array argument.
