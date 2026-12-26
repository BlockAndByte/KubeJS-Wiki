---
title: "Merge stack NBT"
topic_id: core.server.with-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.with-nbt.example1
---

Look for `with-nbt` in the log.

Save this in `kubejs/server_scripts/with-nbt.js`. Start the server.

## Syntax

`stack.withNBT(fields)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `fields` | `{ more: 2 }` | Fields to merge into the existing data. |

`Item.withNBT(stack, nbt)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `s` | Item stack to use. |
| `nbt` | `{ x: 5 }` | NBT data to apply. |

`stack.withNBT(fields)` adds fields to the returned stack. Read both original and added fields on the result.

## Example

```javascript
// Merge stack NBT.
ServerEvents.loaded(event => {
	// Start with an untagged stick.
	const s = Item.of('minecraft:stick')
	// Pass the item, count and NBT.
	const stack = Item.of(s, 3, { test: 1 })
	// Add a second field to the tagged stack.
	const merged = stack.withNBT({ more: 2 })
	console.info(
		'with-nbt nbt ' +
			[
				merged.nbt.test,
				merged.nbt.more,
				stack.nbt.contains('more'),
				s.nbt != null,
				// Pass the base stack and NBT data.
				Item.withNBT(s, { x: 5 }).nbt.x
			].join('/')
	)
})
```

## What it does

Use `stack.withNBT({more: 2})` to add a field. The returned stack retained its original field and gained the second. The original stack did not gain the second field.
