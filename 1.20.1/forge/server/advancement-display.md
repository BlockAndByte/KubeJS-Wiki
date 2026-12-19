---
title: "Check for an advancement display"
topic_id: core.server.advancement-display
kind: guide
folders:
  - server_scripts
examples:
  - core.server.advancement-display.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/advancement-display.js`

```javascript
// Check for an advancement display.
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

The Stone Age advancement returned true for `hasDisplay()`. Its title and description resolved to English text. The diamond hoe recipe unlock returned false.
