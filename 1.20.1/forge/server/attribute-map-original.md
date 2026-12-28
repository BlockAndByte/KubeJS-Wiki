---
title: "Read an item’s attack damage modifiers"
topic_id: core.server.attribute-map-original
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-original.example1
---

Load this server script before opening the world.

`kubejs/server_scripts/attribute-map-original.js`

## Syntax

`item.getAttributes(attribute)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `'minecraft:generic.attack_damage'` | Attribute whose modifiers to read. |

## Example

```javascript
// Inspect the attack damage modifiers on a diamond sword.
ServerEvents.loaded(event => {
  let item = Item.of('minecraft:diamond_sword').item
  let modifiers = item.getAttributes('minecraft:generic.attack_damage')
  console.info('Damage modifiers: ' + modifiers.size())
  modifiers.forEach(modifier => console.info('Damage amount: ' + modifier.amount))
})
```

## What it does

The diamond sword had one attack damage modifier with an amount of six. Other sources can contribute to the player’s total damage. The returned list is a snapshot for one attribute.
