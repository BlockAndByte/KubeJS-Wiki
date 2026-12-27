---
title: Compare a mob's name and type
topic_id: core.server.read-custom-mob-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-custom-mob-name.example
section: Server scripts
related:
  - core.server.entity-undead
  - core.server.entity-alias-clear-fire
  - core.server.entity-alias-same-team
  - core.server.entity-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

Assign `mob.customName` to change the displayed name. Assign `null` to clear it.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Create a cow without adding it to the world.
	const mob = event.level.createEntity('minecraft:cow')
	try {
		mob.customName = Text.of('Meadow')
		console.info('RESULT mobnames.custom ' + [mob.username,mob.name.string,mob.displayName.string,mob.type].join('/'))
		mob.customName = null
		console.info('RESULT mobnames.reset ' + mob.username)
	} finally {
		mob.discard()
	}
})
```

For bold gold text with italics turned off, replace `Text.of('Meadow')` with `Text.of('Meadow').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The cow's username, name and display name read `Meadow` after the change. Its type remained `minecraft:cow`. Clearing the custom name restored `minecraft:cow` as its username. The cow never enters the world.
