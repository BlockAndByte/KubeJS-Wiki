---
title: "Choose where to detect trampled farmland"
topic_id: core.server.farmland-sides
kind: guide
folders:
  - server_scripts
examples:
  - core.server.farmland-sides.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/farmland-sides.js`

```javascript
// Choose where to detect trampled farmland.
let check = 0,
	joined = 0,
	soil = 0
BlockEvents.farmlandTrampled(event => soil++)
```

## What it does

After a player landed on farmland, both sides saw dirt at that position. Only the server received the trample callback.
