---
title: Compare focus budgets
topic_id: addon.kubejs-thaumaturge.thaum-budgets
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-budgets.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the complexity budget for each of the three focus tiers.

## Syntax

`Spells.analyze(player, focus, spell).budget()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `focus` | `focus` | Focus stack containing the spell. |
| `spell` | `spell` | Spell configuration for the focus. |

Use `Spells.analyze(player, focus, spell).budget()` with the same spell for each focus tier.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let budgetsChecked = false

// Read the complexity budget for each of the three focus tiers.
PlayerEvents.tick(event => {
	if (budgetsChecked) return
	budgetsChecked = true
	// Build a Bolt followed by Fire.
	// Style, parts.
	const spell = Spells.chain('instant', ['thaumaturge:bolt', 'thaumaturge:fire'])
	// Analyze the same spell with each focus.
	const budgets = [1, 2, 3].map(tier => {
		// Select a focus for this tier.
		const focus = Item.of('thaumaturge:focus_' + tier)
		// Player, focus, spell.
		return Spells.analyze(event.player, focus, spell).budget()
	})
	console.info('Focus budgets ' + budgets.join('/'))
})
```

## What it does

The three tiers allow 20, 40 and 75 complexity in the tested configuration. A larger budget does not unlock research.
