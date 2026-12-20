---
title: "Check a queued tag change"
topic_id: core.server.tag-action-queue
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-action-queue.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/tag-action-queue.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	const tag = event.get('kubejs:sticks')
	if (event.actions != null) {
		const before = event.actions.size()
		tag.add('minecraft:stick')
		console.info(
			'queue ' +
				[tag.preEvent === event, event.actions.size() - before].join('/')
		)
	} else tag.add('minecraft:stick')
})
ServerEvents.loaded(event =>
	console.info(
		'applied ' + Item.of('minecraft:stick').hasTag('kubejs:sticks')
	)
)
```

## What it does

During the preliminary item tag event, the tag wrapper pointed back to its event through preEvent. Adding a stick queued one action. The stick had the tag once the server loaded.
