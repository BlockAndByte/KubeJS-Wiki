---
title: Charge a copy of a wand
topic_id: addon.kubejs-thaumaturge.thaumaturge-wand
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-wand.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Make a charged copy without changing the original wand. Create the stacks inside `ServerEvents.loaded`. On Minecraft 26.1.2 a top-level `Item.of` call here fails with `Components not bound yet`.

## Syntax

`ServerEvents.loaded(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Waits until the server has finished loading. |

`Item.of(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'thaumaturge:wand'` | Creates the original wand stack. |

`WandVis.withVis(wand, aspectId, centivis)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `wand` | Supplies the stack to copy. |
| `aspectId` | `'thaumaturge:aer'` | Selects air. |
| `centivis` | `100` | Sets the charge on the copy in hundredths of a unit. |

`WandVis.getVis(wand, aspectId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `wand` | `charged` | Reads the copy first. The second call reads the original wand. |
| `aspectId` | `'thaumaturge:aer'` | Selects the same aspect for both readings. |

## Example

```javascript
// Wait for the server to finish loading before creating the wand.
ServerEvents.loaded(event => {
	// Start with an uncharged wand.
	const wand = Item.of('thaumaturge:wand')
	// Put 100 centivis of air on a copy of the wand.
	const charged = WandVis.withVis(wand, 'thaumaturge:aer', 100)
	// Read the air charge on the copy.
	console.info('Air charge ' + WandVis.getVis(charged, 'thaumaturge:aer'))
	// Compare the air charge on the original wand.
	console.info('Original charge ' + WandVis.getVis(wand, 'thaumaturge:aer'))
})
```

## What it does

The server logged `Air charge 100` for the copy and `Original charge 0` for the original wand.
