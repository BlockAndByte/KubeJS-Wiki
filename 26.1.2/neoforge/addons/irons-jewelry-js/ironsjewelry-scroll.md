---
title: Create a pattern scroll
topic_id: addon.irons-jewelry-js.ironsjewelry-scroll
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-scroll.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Prepare a scroll for the Gemset Ring pattern.

## Syntax

`IronsJewelry.createPatternScroll(server, patternId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `server` | `event.server` | Running server used to look up the pattern. |
| `patternId` | `'irons_jewelry:gemset_ring'` | Identifier of the pattern to load. |

`IronsJewelry.createPatternScroll(server, patternId)` creates a scroll for the supplied pattern. Check `scroll.empty` before using it.

## Example

```javascript
// Look up a pattern after the server loads its data.
PlayerEvents.loggedIn(event => {
	// Build a scroll without unlocking the pattern.
	// Access provider, pattern ID.
	const scroll = IronsJewelry.createPatternScroll(event.server, 'irons_jewelry:gemset_ring')
	console.info('Ring scroll created ' + !scroll.empty)
})
```

## What it does

The pattern produced a nonempty scroll. Creating the stack does not give it to the player.
