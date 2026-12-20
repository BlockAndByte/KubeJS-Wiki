---
title: "Match an exact stack tag"
topic_id: core.server.strong-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.strong-nbt.example1
---

Look for `CORE1201 strong-nbt` in the log.

Save this in `kubejs/server_scripts/strong-nbt.js`. Start the server.

```javascript
// Match an exact stack tag.
ServerEvents.loaded(event => {
	const plain = Item.of('minecraft:stick')
	const marked = plain.withNBT({ grade: 1 })
	const extra = marked.withNBT({ counted: 2 })
	console.info(
		'CORE1201 strong-nbt strong ' +
			[
				marked.strongNBT().test(marked),
				marked.strongNBT().test(extra),
				marked.strongNBT().test(plain)
			].join('/') +
			' END'
	)
})
```

## What it does

The `strongNBT()` ingredient accepted the original tagged stick. Adding an extra field or removing the tag made it fail. An exact match on a stick with `grade:1` rejected an additional key, a missing grade and `grade:2`. The platform helper rejected both a hoe with an additional field and one without the required field.
