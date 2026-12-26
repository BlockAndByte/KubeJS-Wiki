---
title: Read spell problems
topic_id: addon.kubejs-thaumaturge.thaum-problems
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-problems.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Show the first player why a spell fails validation.

## Syntax

`Spells.analyze(player, focus, spell)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `focus` | `focus` | Focus stack containing the spell. |
| `spell` | `spell` | Spell configuration for the focus. |

`report.problems().forEach(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `problem => { … }` | Runs once per element in the collection. |

`report.problems().size()`

`Spells.analyze(player, focus, spell)` returns the report. Iterate over `report.problems()` and send each message to the player.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let problemsChecked = false

// Show the first player why a spell fails validation.
PlayerEvents.tick(event => {
	if (problemsChecked) return
	problemsChecked = true
	// Create a focus without putting it in the inventory.
	const focus = Item.of('thaumaturge:focus_1')
	// Build a Bolt followed by Fire.
	// Style, parts.
	const spell = Spells.chain('instant', ['thaumaturge:bolt', 'thaumaturge:fire'])
	// Analyze the spell for this player.
	// Player, focus, spell.
	const report = Spells.analyze(event.player, focus, spell)
	report.problems().forEach(problem => event.player.tell(problem.message()))
	console.info('Spell problems ' + report.problems().size())
})
```

## What it does

The test player lacked Focus Medium: Bolt and Basic Auromancy. Your messages depend on your research. This script checks the spell without casting it.
