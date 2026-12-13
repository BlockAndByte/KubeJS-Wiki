---
layout: wiki
title: "Read a tag\u2019s values and keys"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  const planks = items.getValues('#minecraft:planks')
  console.info('reg-values ' + ([planks.getKeys().size(), planks.getValues().size(), planks.iterator().hasNext(), planks.holders().size()].join(' / ')))
})
```

## What it does

Counts the keys, values and underlying holders in the planks tag. All three sizes matched and the iterator had an entry.
