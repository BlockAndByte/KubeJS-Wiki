---
title: "Define a scripted Victus spell effect"
topic_id: addon.kubethaum.victus-part
kind: guide
addon_id: kubethaum
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubethaum.victus-part.example1
---

Use this with [the target counter](script-targets.md). Load the definition before preparing the focus. This effect sends a script event and provides no healing by itself.

Save this in `kubejs/server_scripts/victus-part.js`. Open a test world to load it.

## Syntax

`ThaumData.registry(event, registry, id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Data generator running after mod data loads. |
| `registry` | `'spell_part'` | Thaumaturge registry to populate. |
| `id` | `'kubejs:count_victus'` | ID of the new registry entry. |
| `data` | `part` | Data to write at this ID. |

## Example

```javascript
// Add the part after mod data loads.
ServerEvents.generateData('after_mods', event => {
  let part = {
    aspect: 'thaumaturge:victus',
    behavior: { type: 'thaumaturge:scripted_effect', key: 'count_victus' },
    complexity: 3,
    icon: 'thaumaturge:textures/foci/heal.png'
  }
  // Register the data under a new spell part ID.
  ThaumData.registry(event, 'spell_part', 'kubejs:count_victus', part)
})
```

## What it does

The server accepted the part in a tier 3 Self spell and dispatched its key on a funded wand cast.
