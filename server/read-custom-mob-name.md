---
layout: wiki
title: "Compare a mob's name and type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click tuff with your main hand and check the server log.

```javascript
// Run the example when a player right-clicks tuff.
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

## What it does

The cow's username, name and display name read `Meadow` after the change. Its type remained `minecraft:cow`. Clearing the custom name restored `minecraft:cow` as its username. The cow never enters the world.
