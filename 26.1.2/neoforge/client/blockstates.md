---
title: Generate blockstates
topic_id: core.client.blockstates
kind: guide
folders:
  - client_scripts
examples:
  - core.client.blockstates.example
section: Client scripts
related:
  - core.client.item-definition
  - core.client.item-model
  - core.client.item-textures
  - core.startup.model-properties
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Handle ClientEvents.generateAssets with the callback below.
ClientEvents.generateAssets('after_mods', event => {
	// Block state using the values below.
	event.blockState('example:stone', state => state.simpleVariant('', 'minecraft:block/stone'))
	// Multipart state using the values below.
	event.multipartState('example:stone_parts', state => state.part('', 'minecraft:block/stone'))
})
```

## What it does

Creates `blockstates/stone.json` with one default variant and `blockstates/stone_parts.json` with one unconditional multipart entry. Both use the vanilla stone model. This generates a resource without registering new content.
