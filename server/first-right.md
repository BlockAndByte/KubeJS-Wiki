---
layout: wiki
title: "Detect a first right click"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ItemEvents.firstRightClicked with the callback below.
ItemEvents.firstRightClicked('minecraft:feather', event => {
	console.info('First right click by ' + event.player.getName().getString())
})
```

## What it does

Logs the player name on the right-click signal while holding a feather. Verified by sending the corresponding first-click packet from the test client.
