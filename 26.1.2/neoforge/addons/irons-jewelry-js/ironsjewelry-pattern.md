---
title: Read a jewelry pattern
topic_id: addon.irons-jewelry-js.ironsjewelry-pattern
kind: guide
addon_id: irons-jewelry-js
folders:
  - server_scripts
examples:
  - addon.irons-jewelry-js.ironsjewelry-pattern.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect a sample ring without giving it to the player.

## Syntax

`IronsJewelry.createExample(server, patternId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `server` | `event.server` | Running server used to look up the pattern. |
| `patternId` | `'irons_jewelry:gemset_ring'` | Identifier of the pattern to load. |

`IronsJewelry.createExample(server, patternId)` builds the ring stack. Pass that stack to `IronsJewelry.getPatternId` to read the pattern.

## Example

```javascript
// Inspect a sample when a player joins.
PlayerEvents.loggedIn(event => {
	// Build a ring from the installed pattern.
	// Access provider, pattern ID.
	const ring = IronsJewelry.createExample(event.server, 'irons_jewelry:gemset_ring')
	console.info('Ring pattern ' + IronsJewelry.getPatternId(ring))
})
```

## What it does

The server logs the pattern ID for the gemset ring. The ring stays in the script.

## Pattern access

Reading a pattern ID does not establish that the player has unlocked it. The separate unlock check read the player’s unlock list and restored it afterward. See [Create a pattern scroll](ironsjewelry-scroll.md) for the scroll itself.
