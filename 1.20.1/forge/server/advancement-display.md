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

`kubejs/server_scripts/advancement-display.js`

## Syntax

`child.hasDisplay()`

`hidden.hasDisplay()`

`child.hasDisplay()` checks for display metadata before reading the title and description.

## Example

```javascript
// Check for an advancement display.
ServerEvents.loaded(event => {
	// Access server advancements.
	const s = event.server
	// Look up the story root.
	const root = s.getAdvancement('minecraft:story/root')
	// Read Stone Age.
	const child = s.getAdvancement('minecraft:story/mine_stone')
	// Check a missing ID.
	const missing = s.getAdvancement('kubejs:no_such_goal')
	// Compare a recipe advancement.
	const hidden = s.getAdvancement('minecraft:recipes/tools/diamond_hoe')
	console.info(
		'tree ' +
			[
				root.getId(),
				child.parent.id(),
				root.children.contains(child),
				root.parent == null,
				missing == null
			].join('/')
	)
	console.info(
		'display ' +
			[
				child.hasDisplay(),
				child.title.string,
				child.description.string,
				child.displayText.string.includes('Stone Age')
			].join('/')
	)
	console.info('hidden ' + [hidden.hasDisplay()].join('/'))
})
```

## What it does

The Stone Age advancement returned true for `hasDisplay()`. Its title and description resolved to English text. The diamond hoe recipe unlock returned false.
