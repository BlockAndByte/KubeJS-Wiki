---
layout: wiki
title: "Check the block entity renderer event"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Handle ClientEvents.blockEntityRendererRegistry with the callback below.
ClientEvents.blockEntityRendererRegistry(event =>
	console.info('Block entity registration ' + typeof event.register))
```

## What it does

Logs the type of `event.register` when the client opens block entity renderer registration. It printed `function`. No renderer is changed.
