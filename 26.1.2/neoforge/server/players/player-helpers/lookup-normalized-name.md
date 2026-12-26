---
title: Find a player by name in the current dimension
topic_id: core.server.lookup-normalized-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.lookup-normalized-name.example
section: Server scripts
related:
  - core.server.player-self
  - core.server.player-spawn-check
  - core.server.world-players
  - core.server.player-profile
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`event.level.players.find(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `player => { … }` | Decides which values match. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

`event.level.players.find(predicate)` searches the current dimension. Trim the input and compare both names in lowercase.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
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
