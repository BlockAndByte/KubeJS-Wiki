---
title: Copy a wand with stored vis
topic_id: addon.kubejs-thaumaturge.thaum-copy-vis
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaum-copy-vis.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Compare a wand with a charged copy when the player joins.

## Syntax

`WandVis.withVis(wand, aspectId, centivis)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `wand` | Wand whose stored vis should change. |
| `aspectId` | `'thaumaturge:aer'` | Identifies the aspect the operation acts on. |
| `centivis` | `42` | Vis amount in hundredths of a unit. |

`WandVis.withVis(wand, aspectId, centivis)` creates a charged copy. Compare both stacks with `WandVis.getVis`.

## Example

```javascript
// Compare a wand with a charged copy when the player joins.
PlayerEvents.loggedIn(event => {
	// Create an uncharged wand.
	const wand = Item.of('thaumaturge:wand')
	// Give the copy 42 centivis of Aer.
	// Wand, aspect, centivis.
	const copy = WandVis.withVis(wand, 'thaumaturge:aer', 42)
	// Wand, aspect.
	console.info('Aer copy ' + WandVis.getVis(wand, 'thaumaturge:aer') + '/' + WandVis.getVis(copy, 'thaumaturge:aer'))
})
```

## What it does

The original wand stays empty. The copy holds 42 centivis of Aer.
