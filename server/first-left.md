---
layout: wiki
title: "Detect a first left click"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ItemEvents.firstLeftClicked with the callback below.
ItemEvents.firstLeftClicked('minecraft:feather', event => {
	console.info('First left click by ' + event.player.getName().getString())
})
```

## What it does

Logs the player name on the left-click signal while holding a feather. Verified by sending the corresponding first-click packet from the test client.
