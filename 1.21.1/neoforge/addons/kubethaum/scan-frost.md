---
title: "Give blue ice a scan key"
topic_id: addon.kubethaum.scan-frost
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.scan-frost.example1
---

Aim at blue ice with the Thaumometer. Compare a short tap with a full scan using a new player. Reopen the world after saving.

Save this in `kubejs/server_scripts/scan-frost.js`. Open a test world to load it.

## Syntax

`ServerEvents.generateData(phase, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `phase` | `'before_mods'` | Generate data before mod data loads. |
| `callback` | `event => { ... }` | Receives the data generation event. |

`ThaumData.registry(event, registry, id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running before mod data loads. |
| `registry` | `'scan'` | Thaumaturge registry to populate. |
| `id` | `'kubejs:ice'` | Identifier for the scan definition. |
| `data` | `{ key: 'kubejs:scanned_ice', blocks: ['minecraft:blue_ice'] }` | Research key and placed blocks that grant it. |

## Example

```javascript
// Generate the scan definition before loading mod data.
ServerEvents.generateData('before_mods', event => {
  // Attach a research key to blue ice.
  ThaumData.registry(event, 'scan', 'kubejs:ice', {
    key: 'kubejs:scanned_ice',
    blocks: ['minecraft:blue_ice']
  })
})
```

## What it does

Two Survival tests used a fresh player and a player with all aspects discovered. Both started without `kubejs:scanned_ice`. A short tap left the block scannable and the key unknown. Only the full scan granted the custom key. Check `ThaumProgress.isKnown(player, 'kubejs:scanned_ice')` to distinguish this key from the normal scan. In a separate test, using `items` instead of `blocks` left the key unknown after scanning placed blue ice.
