---
layout: wiki
title: "Find a player by name in the current dimension"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click tuff with your main hand and check the server log.

```javascript
// Run the example when a player right-clicks tuff.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Read the name of the player who clicked.
	const name = event.player.username
	// Add spaces and change the case to simulate typed input.
	const query = '  ' + name.toUpperCase() + '  '
	// Compare both names in lowercase after trimming the query.
	const match = event.level.players.find(player =>
		player.username.toLowerCase() === query.trim().toLowerCase()
	)
	console.info('RESULT userlookup.match ' + (match === event.player))
})
```

## What it does

The log prints `true` when the search finds the clicking player. The search uses the current level. The same player was absent from the Nether list during the Overworld check.
