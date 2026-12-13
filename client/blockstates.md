---
layout: wiki
title: "Generate blockstates"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
ClientEvents.generateAssets('after_mods', event => {
  event.blockState('example:stone', state => state.simpleVariant('', 'minecraft:block/stone'))
  event.multipartState('example:stone_parts', state => state.part('', 'minecraft:block/stone'))
})
```

## What it does

Creates `blockstates/stone.json` with one default variant and `blockstates/stone_parts.json` with one unconditional multipart entry. Both use the vanilla stone model. This generates a resource without registering new content.
