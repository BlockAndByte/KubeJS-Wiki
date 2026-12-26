---
title: "Match an exact stack tag"
topic_id: core.server.strong-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.strong-nbt.example1
---

Look for `strong-nbt` in the log.

Save this in `kubejs/server_scripts/strong-nbt.js`. Start the server.

## Syntax

`marked.strongNBT().test(input)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `input` | `marked` | Candidate value to check against the predicate. |

`stack.strongNBT()` requires matching NBT. Compare the original with a stack that has an extra field.

## Example

```javascript
// Match an exact stack tag.
ServerEvents.loaded(event => {
	// Start with an untagged stick.
	const plain = Item.of('minecraft:stick')
	// Add a grade.
	const marked = plain.withNBT({ grade: 1 })
	// Add a second field.
	const extra = marked.withNBT({ counted: 2 })
	console.info(
		'strong-nbt strong ' +
			[
				marked.strongNBT().test(marked),
				marked.strongNBT().test(extra),
				marked.strongNBT().test(plain)
			].join('/')
	)
})
```

## What it does

The `strongNBT()` ingredient accepted the original tagged stick. Adding an extra field or removing the tag made it fail. An exact match on a stick with `grade:1` rejected an additional key, a missing grade and `grade:2`. The platform helper rejected both a hoe with an additional field and one without the required field.
