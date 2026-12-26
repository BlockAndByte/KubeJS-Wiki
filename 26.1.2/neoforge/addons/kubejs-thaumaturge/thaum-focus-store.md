---
title: Store a spell on a focus
topic_id: addon.kubejs-thaumaturge.thaum-focus-store
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-focus-store.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Write a spell to a focus and check the saved value.

## Syntax

`Spells.setSpell(focus, spell)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `focus` | `focus` | Focus stack containing the spell. |
| `spell` | `spell` | Spell configuration for the focus. |

`Spells.spellOf(focus).equals(other)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `focus` | `focus` | Focus stack containing the spell. |
| `other` | `spell` | Second value to compare. |

`Spells.setSpell(focus, spell)` stores the chain. Compare the value returned by `Spells.spellOf(focus)` with the original.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let focusstoreChecked = false

// Write a spell to a focus and check the saved value.
PlayerEvents.tick(event => {
	if (focusstoreChecked) return
	focusstoreChecked = true
	// Create a focus without putting it in the inventory.
	const focus = Item.of('thaumaturge:focus_1')
	// Build a Bolt followed by Fire.
	// Style, parts.
	const spell = Spells.chain('instant', ['thaumaturge:bolt', 'thaumaturge:fire'])
	// Focus, spell.
	Spells.setSpell(focus, spell)
	console.info('Focus saved ' + Spells.spellOf(focus).equals(spell))
})
```

## What it does

The spell read from the focus equals the original. The player can store this spell even when they lack the research to use it.
