---
title: Read game rules by ID
topic_id: core.server.read-level-game-rules
kind: guide
folders:
  - server_scripts
examples:
  - core.server.read-level-game-rules.example
section: Server scripts
related:
  - core.server.level-players
  - core.server.level-game-counter
  - core.server.level-runtime-side
  - core.server.level-time-check
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click yellow concrete with your main hand and check the server log. The script leaves the rules unchanged.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:yellow_concrete'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Read the current level's game rules without changing them.
// Match minecraft:yellow_concrete, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:yellow_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get the rules for the level where the click happened.
	const rules = event.level.gameRules
	// Resolve both a short ID and a full ID.
	const keep = rules.getRule('keep_inventory')
	// Look up the random tick speed using its full ID.
	const speed = rules.getRule('minecraft:random_tick_speed')
	console.info('RESULT rulelookup.keys ' + [keep != null, speed != null, rules.getRule('not_a_rule') == null].join('/'))
	console.info('RESULT rulelookup.values ' + [rules.get(keep), rules.get(speed)].join('/'))
	console.info('RESULT rulelookup.bindings ' + [typeof rules.getBoolean, typeof rules.getInt].join('/'))
})
```

## What it does

Resolve a short or full ID with `getRule()`, then pass the result to `get()`. The test world returned false for keeping inventory and 3 for random tick speed. Your world may have different values. An unknown ID returned null. The script also checks whether the optional getter names exist.

## Issues

> The Java methods `getBoolean()` and `getInt()` were undefined in this script environment. Calling `getBoolean()` stopped the handler. Use the two-step lookup shown above.
