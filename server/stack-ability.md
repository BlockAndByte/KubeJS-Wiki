---
layout: wiki
title: "Resolve a NeoForge item ability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  console.info('stack-ability ' + (Item.wrapItemAbility('hoe_till').name()))
})
```

## What it does

Returns an item ability named `hoe_till`. This example looks up the ability without using a tool.
