---
layout: wiki
title: "Check an apple\u2019s stack and effect count"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
  const stack = Item.of('minecraft:apple')
  console.info('entity-consume-default ' + (stack.finishUsingItem(event.server.overworld(), mob).isEmpty() + ' / ' + mob.getActiveEffects().size()))
})
```

## What it does

Finishing one apple on an unspawned chicken leaves an empty stack and zero active effects. The log shows `true / 0`.
