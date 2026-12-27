---
title: Scan a diamond when it is used
topic_id: addon.kubejs-thaumaturge.thaumaturge-scan-diamond
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-scan-diamond.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Request a scan when a player right-clicks with a diamond.

## Syntax

`Scanning.scan(player, item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `player` | `event.player` | Player affected by the operation. |
| `item` | `event.item` | Item or stack to use. |

In the diamond right-click callback, pass the player and held stack to `Scanning.scan(player, item)`.

## Example

```javascript
// Handle right-clicks with a diamond on the server.
// Match the held item (minecraft:diamond), then run the callback on right-click.
ItemEvents.rightClicked('minecraft:diamond', event => {
	// Ask Thaumaturge to scan the held stack.
	// Player, scan target.
	Scanning.scan(event.player, event.item)
})
```

## What it does

Right-clicking with a diamond added research. After a stick click followed by a diamond click, the player’s knowledge included the completed entry `thaumaturge:scanned/aspect/thaumaturge/vitreus`. A stick did not trigger this handler. A scanned diamond can remain scannable.
