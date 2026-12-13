---
layout: wiki
title: "Sample entries from a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const items = Registry.of('minecraft:item')
  const planks = items.getValues('#minecraft:planks')
  console.info('reg-sample ' + ([planks.containsValue(planks.getRandom()), items.getId(planks.getRandom(Utils.newRandom(7))), items.getId(planks.getRandom(Utils.newRandom(7)))].join(' / ')))
})
```

## What it does

Checks that a random choice belongs to the tag. Two fresh random sources with the same seed returned the same plank ID.
