---
title: Convert a tag to a value
topic_id: core.server.nbt-convert
kind: guide
folders:
  - server_scripts
examples:
  - core.server.nbt-convert.example
section: Server scripts
related:
  - core.server.nbt-list
  - core.server.nbt-decimals
  - core.server.nbt-integers
  - core.server.nbt-compound
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`NBT.intTag(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `42` | Number to store in the numeric tag. |

`NBT.fromTag(tag)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `tag` | Identifies the tag. |

`NBT.intTag(value)` creates an integer tag. `NBT.fromTag(tag)` reads the value back.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the int tag result in tag.
	const tag = NBT.intTag(42)
	console.info(
		'nbt-convert ' +
			(NBT.fromTag(tag) + ' / ' + NBT.toJson(NBT.toTag(tag)) + ' / ' + NBT.stringTag('stone'))
	)
})
```

## What it does

Reads a numeric value back from an integer tag, converts it through JSON and prints a quoted string tag.
