---
layout: wiki
title: "Log block placement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
BlockEvents.placed('minecraft:cobblestone', event => {
  console.info('placed ' + event.getBlock().id + ' placed by ' + event.getEntity().getName().getString() + ' in ' + event.getLevel().dimension)
})
```

## What it does

Prints the placed cobblestone, the player’s name and the dimension. Read `dimension` as a property.
