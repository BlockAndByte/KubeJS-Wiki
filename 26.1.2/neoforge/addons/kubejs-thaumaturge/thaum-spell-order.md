---
title: Read spell node order
topic_id: addon.kubejs-thaumaturge.thaum-spell-order
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-spell-order.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

List the parts in an instant spell.

## Syntax

`Spells.chain(mode, partIds)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `mode` | `'instant'` | Selects how the spell chain begins. |
| `partIds` | `['thaumaturge:bolt', 'thaumaturge:fire']` | Spell parts appended after the origin in the supplied order. |

`spell.nodes().toArray().map(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `node => { … }` | Converts each element to the value returned by this function. |

`Spells.chain(mode, partIds)` builds an ordered spell. Read `spell.nodes()` to inspect the origin and subsequent parts.

This runs once per script load for the first player whose tick reaches the callback.

## Example

```javascript
// Run once on the first player tick after the script loads.
let spellorderChecked = false

// List the parts in an instant spell.
PlayerEvents.tick(event => {
	if (spellorderChecked) return
	spellorderChecked = true
	// Build a Bolt followed by Fire.
	// Style, parts.
	const spell = Spells.chain('instant', ['thaumaturge:bolt', 'thaumaturge:fire'])
	// Read the identifier from each part key.
	const parts = spell.nodes().toArray().map(node => String(node.part().identifier()))
	console.info('Spell order ' + parts.join('/'))
})
```

## What it does

The spell begins with an origin node, followed by Bolt and Fire in the supplied order.
