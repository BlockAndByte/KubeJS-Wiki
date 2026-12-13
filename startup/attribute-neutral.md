---
layout: wiki
title: "Set neutral attribute sentiment"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('attribute', event => {
  event.create('kubejs:attribute_neutral').range(1, 0, 4).neutralSentiment()
})
```

## What it does

The attribute returns gray for both positive and negative changes.
