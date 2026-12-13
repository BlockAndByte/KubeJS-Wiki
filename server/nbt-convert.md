---
layout: wiki
title: "Convert a tag to a value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const tag = NBT.intTag(42)
  console.info('nbt-convert ' + (NBT.fromTag(tag) + ' / ' + NBT.toJson(NBT.toTag(tag)) + ' / ' + NBT.stringTag('stone')))
})
```

## What it does

Reads a numeric value back from an integer tag, converts it through JSON and prints a quoted string tag.
