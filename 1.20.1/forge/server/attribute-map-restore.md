---
title: "Restore a removed attack damage modifier"
topic_id: core.server.attribute-map-restore
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-restore.example1
---

Load this server script before opening the world. Use a test world because this changes the shared item definition for every stack.

`kubejs/server_scripts/attribute-map-restore.js`

## Syntax

`item.getAttributes(attribute)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.attack_damage'` | Attribute whose modifiers to read. |

`item.removeAttribute(attribute, uuid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `damage` | Attribute to change. |
| `uuid` | `modifier.id` | ID of the modifier to remove. |

`item.addAttribute(attribute, uuid, name, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `damage` | Attribute to change. |
| `uuid` | `modifier.id` | Unique ID for this modifier. |
| `name` | `modifier.name` | Label for this modifier. |
| `amount` | `modifier.amount` | Size of the change. |
| `operation` | `modifier.operation` | How the modifier affects the attribute. |

`damage` holds the attack damage ID. The saved list retains the original modifier while the live definition changes.

## Example

```javascript
// Remove one attack damage modifier and put it back.
ServerEvents.loaded(event => {
  let item = Item.of('minecraft:diamond_sword').item
  let damage = 'minecraft:generic.attack_damage'
  let saved = item.getAttributes(damage)
  if (saved.isEmpty()) return
  let modifier = saved.get(0)
  try {
    // Remove only the modifier identified by this UUID.
    item.removeAttribute(damage, modifier.id)
    console.info('During removal: ' + item.getAttributes(damage).size())
  } finally {
    // Restore the saved modifier with its original operation.
    item.addAttribute(damage, modifier.id, modifier.name, modifier.amount, modifier.operation)
  }
  console.info('After restoration: ' + item.getAttributes(damage).size())
})
```

## What it does

The diamond sword had zero attack damage modifiers during removal and one after restoration. The restored amount was six. This restores one modifier by UUID and leaves other attributes alone.
