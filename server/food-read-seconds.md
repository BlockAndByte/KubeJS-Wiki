---
layout: wiki
title: "Read a configured eating time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-read-seconds ' + new Food().eatSeconds(2).getEatSeconds())
})
```

## What it does

Sets the eating time to two seconds. The builder returns `2` in the server log.
