---
layout: wiki
title: "Check the physical client"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Check which physical side is running the game.

```javascript
// Check whether the game runs in a client installation.
console.info('Client installation ' + RenderJSUtil.client)
```

## What it does

A single-player world logs true even from a server script. This check identifies the physical side. It cannot tell you which script folder is running.
