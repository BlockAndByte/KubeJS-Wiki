---
title: Read a player's permission thresholds
topic_id: core.server.permission-thresholds
kind: guide
folders:
  - server_scripts
examples:
  - core.server.permission-thresholds.example
section: Server scripts
related:
  - core.server.player-operator
  - core.server.player-permission
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click tuff with your main hand and check the server log.

## Syntax

`p.hasPermission(level)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `level` | `i` | Minimum permission level required for this check to pass. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:tuff'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Call `hasPermission(level)` for each level from 0 through 4. Each digit is 1 for a pass and 0 for a failure.

`p.hasPermission(i)` Use one for an allowed level and zero for a denied level.

## Example

```javascript
// Run the example when a player right-clicks tuff.
// Match minecraft:tuff, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:tuff', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Select the player who clicked.
	const p = event.player
	// Use one for an allowed level and zero for a denied level.
	const has = i => p.hasPermission(i) ? 1 : 0
	console.info('RESULT playerperms.levels ' + [0,1,2,3,4].map(has).join(''))
	console.info('RESULT playerperms.op ' + p.op)
})
```

## What it does

Read the five digits from left to right for levels 0 through 4. A level 2 player produced `11100`. The separate operator check stayed false even at level 4 for a test profile outside the operator list. This example leaves permissions unchanged.
