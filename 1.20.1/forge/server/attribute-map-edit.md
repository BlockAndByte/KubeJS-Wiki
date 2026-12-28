---
title: "Add a luck modifier by UUID"
topic_id: core.server.attribute-map-edit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.attribute-map-edit.example1
---

Load this server script before opening the world. Use a test world because this changes the shared item definition for every stack.

`kubejs/server_scripts/attribute-map-edit.js`

## Syntax

`item.removeAttribute(attribute, uuid)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `luck` | Attribute to change. |
| `uuid` | `id` | ID of the modifier to remove. |

`item.addAttribute(attribute, uuid, name, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `attribute` | `luck` | Attribute to change. |
| `uuid` | `id` | Unique ID for this modifier. |
| `name` | `'Garden'` | Label for this modifier. |
| `amount` | `3` | Size of the change. |
| `operation` | `'addition'` | How the modifier affects the attribute. |

`luck` is `minecraft:generic.luck`. Keep `id` stable so the script can replace its own modifier.

## Example

```javascript
// Add a luck modifier to the shared diamond hoe definition.
ServerEvents.loaded(event => {
  let item = Item.of('minecraft:diamond_hoe').item
  let luck = 'minecraft:generic.luck'
  let id = '6e232b15-f623-4bc3-8355-5ef54fd09633'
  // Remove any earlier copy of this modifier before adding it.
  item.removeAttribute(luck, id)
  // Add three luck points with a stable modifier ID.
  item.addAttribute(luck, id, 'Garden', 3, 'addition')
  console.info('Luck modifiers: ' + item.getAttributes(luck).size())
})
```

## What it does

The diamond hoe had one luck modifier worth three points. The change lasts for the lifetime of the shared item definition. Remove the script and restart Minecraft to discard it.
