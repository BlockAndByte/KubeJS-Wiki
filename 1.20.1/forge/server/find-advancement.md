---
title: "Look up a server advancement"
topic_id: core.server.find-advancement
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-advancement.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/find-advancement.js`

```javascript
// Look up a server advancement.
ServerEvents.loaded(event => {
	const s = event.server
	const root = s.getAdvancement('minecraft:story/root')
	const child = s.getAdvancement('minecraft:story/mine_stone')
	const missing = s.getAdvancement('kubejs:no_such_goal')
	const hidden = s.getAdvancement('minecraft:recipes/tools/diamond_hoe')
	console.info(
		'CORE1201 tree ' +
			[
				root.getId(),
				child.parent.id(),
				root.children.contains(child),
				root.parent == null,
				missing == null
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 display ' +
			[
				child.hasDisplay(),
				child.title.string,
				child.description.string,
				child.displayText.string.includes('Stone Age')
			].join('/') +
			' END'
	)
	console.info('CORE1201 hidden ' + [hidden.hasDisplay()].join('/') + ' END')
})
```

## What it does

The lookup returned Stone Age for `minecraft:story/mine_stone` and null for a missing ID. The parent was the story root. Read the identifier with `child.parent.id()` because `id` is a method on this wrapper. Wrapping the same advancement again preserved its ID, equality and hash. The story and adventure roots compared unequal.
