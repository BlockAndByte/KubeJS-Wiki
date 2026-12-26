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

`kubejs/server_scripts/find-advancement.js`

## Syntax

`s.getAdvancement(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:story/root'` | Identifies the advancement or milestone. |

`server.getAdvancement(id)` looks up one ID. Check for null on an unknown ID.

## Example

```javascript
// Look up a server advancement.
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

The lookup returned Stone Age for `minecraft:story/mine_stone` and null for a missing ID. The parent was the story root. Read the identifier with `child.parent.id()` because `id` is a method on this wrapper. Wrapping the same advancement again preserved its ID, equality and hash. The story and adventure roots compared unequal.
