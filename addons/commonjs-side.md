---
layout: wiki
title: "Check the script side"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use the server callback to identify which script context is running.

```javascript
// Run this callback only for server scripts.
Common.onServer(() => {
	console.info('Script side is ' + Common.side)
})
```

## What it does

The server log shows Script side is server in singleplayer. The server context can run inside the Minecraft client. The same callback reported server on a dedicated NeoForge process.
