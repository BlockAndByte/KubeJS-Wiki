---
title: Create integer tags
topic_id: core.server.nbt-integers
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-integers.example
section: Server scripts
related:
  - core.server.nbt-convert
  - core.server.nbt-decimals
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`NBT.byteTag(byteTag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `byteTag` | `7` | Number to store in the specified numeric tag. |

`NBT.b(b)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `b` | `7` | Number to store in the specified numeric tag. |

`NBT.shortTag(shortTag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `shortTag` | `7` | Number to store in the specified numeric tag. |

`NBT.s(s)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `s` | `7` | Number to store in the specified numeric tag. |

`NBT.intTag(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `7` | Number to store in the numeric tag. |

`NBT.i(i)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `i` | `7` | Number to store in the specified numeric tag. |

`NBT.longTag(longTag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `longTag` | `7` | Number to store in the specified numeric tag. |

`NBT.l(l)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `l` | `7` | Number to store in the specified numeric tag. |

The constructors `byteTag`, `shortTag`, `intTag` and `longTag` have the aliases `b`, `s`, `i` and `l` on `NBT`. Each pair stores the same number here.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store each integer type beside its short form.
	const tag = NBT.compoundTag({
		byte: NBT.byteTag(7),
		b: NBT.b(7),
		short: NBT.shortTag(7),
		s: NBT.s(7),
		int: NBT.intTag(7),
		i: NBT.i(7),
		long: NBT.longTag(7),
		l: NBT.l(7)
	})
	console.info('nbt-integers ' + tag.toString())
})
```

## What it does

Each short alias produced the same NBT type as its long form. Byte, short and long values printed with `b`, `s` and `L`. Integers printed without a suffix.
