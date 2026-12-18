---
layout: wiki
title: "Scan a diamond when it is used"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Request a scan when a player right-clicks with a diamond.

```javascript
// Handle right-clicks with a diamond on the server.
ItemEvents.rightClicked('minecraft:diamond', event => {
	// Ask Thaumaturge to scan the held stack.
	Scanning.scan(event.player, event.item)
})
```

## What it does

Dispatching a right-click with a diamond added research for an isolated test player. A stick did not trigger this handler. A scanned diamond can remain scannable.
