---
title: Create decimal tags
topic_id: core.server.nbt-decimals
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-decimals.example
section: Server scripts
related:
  - core.server.nbt-convert
  - core.server.nbt-integers
  - core.server.nbt-list
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`NBT.floatTag(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `1.5` | Number to store in the numeric tag. |

`NBT.f(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `1.5` | Number to store in the numeric tag. |

`NBT.doubleTag(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `1.5` | Number to store in the numeric tag. |

`NBT.d(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `1.5` | Number to store in the numeric tag. |

Compare `NBT.floatTag(value)` with `NBT.f(value)` and `NBT.doubleTag(value)` with `NBT.d(value)` in one compound.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Compare float and double tags with their short forms.
	const tag = NBT.compoundTag({
		float: NBT.floatTag(1.5),
		f: NBT.f(1.5),
		double: NBT.doubleTag(1.5),
		d: NBT.d(1.5)
	})
	console.info('nbt-decimals ' + tag.toString())
})
```

## What it does

The float forms printed `1.5f`. The double forms printed `1.5d`.
