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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/tag-action-queue.js`

```javascript
// Pass the registry and tag callback.
ServerEvents.tags('item', event => {
	const tag = event.get('kubejs:sticks')
	if (event.actions != null) {
		const before = event.actions.size()
		tag.add('minecraft:stick')
		console.info(
			'CORE1201 queue ' +
				[tag.preEvent === event, event.actions.size() - before].join('/') +
				' END'
		)
	} else tag.add('minecraft:stick')
})
ServerEvents.loaded(event =>
	console.info(
		'CORE1201 applied ' + Item.of('minecraft:stick').hasTag('kubejs:sticks') + ' END'
	)
)
```

## What it does

During the preliminary item tag event, the tag wrapper pointed back to its event through preEvent. Adding a stick queued one action. The stick had the tag once the server loaded.
