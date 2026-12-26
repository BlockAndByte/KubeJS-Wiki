---
title: Clear a focus
topic_id: addon.kubejs-thaumaturge.thaum-focus-clear
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-focus-clear.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Remove a stored spell from a focus.

## Syntax

`Spells.setSpell(focus, spell)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `focus` | `focus` | Focus stack containing the spell. |
| `spell` | `spell` | Spell configuration for the focus. |

`Spells.spellOf(focus)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `focus` | `focus` | Focus stack containing the spell. |

Call `Spells.setSpell(focus, null)` to clear the focus. Read `Spells.spellOf(focus)` afterward.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let focusclearChecked = false

// Remove a stored spell from a focus.
PlayerEvents.tick(event => {
	if (focusclearChecked) return
	focusclearChecked = true
	// Create a focus without putting it in the inventory.
	const focus = Item.of('thaumaturge:focus_1')
	// Build a Bolt followed by Fire.
	// Style, parts.
	const spell = Spells.chain('instant', ['thaumaturge:bolt', 'thaumaturge:fire'])
	// Focus, spell.
	Spells.setSpell(focus, spell)
	// Focus, spell.
	Spells.setSpell(focus, null)
	console.info('Blank focus ' + (Spells.spellOf(focus) == null))
})
```

## What it does

Passing null clears the stored spell. Reading the empty focus returns null.
