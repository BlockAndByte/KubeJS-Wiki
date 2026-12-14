---
layout: wiki
title: "Read the loaded level"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log when the Overworld loads. A world can load more than once.

```javascript
LevelEvents.loaded('minecraft:overworld', event => {
  console.info('Read the loaded level = ' + (event.getLevel() != null))
})
```

## What it does

The Overworld callback supplies a level object. The log reports `true`.
