---
title: Detect a first right click
check_scope: Client packet
topic_id: core.server.first-right
kind: guide
folders:
  - server_scripts
examples:
  - core.server.first-right.example
section: Server scripts
related:
  - core.server.deny-an-item-pickup
  - core.server.first-left
  - core.server.handle-a-crafted-item
  - core.server.handle-a-destroyed-item
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle ItemEvents.firstRightClicked with the callback below.
// Item filter, click handler.
ItemEvents.firstRightClicked('minecraft:feather', event => {
	console.info('First right click by ' + event.player.name.string)
})
```

## What it does

Logs the player name on the right-click signal while holding a feather. Verified by sending the corresponding first-click packet from the test client.
