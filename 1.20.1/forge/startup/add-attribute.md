---
title: "Add an attribute to a vanilla tool"
topic_id: core.startup.add-attribute
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-attribute.example1
---

Save this in `kubejs/startup_scripts/add-attribute.js`. Restart the server.

## Syntax

`item.addAttribute(id, uuid, name, amount, operation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:generic.luck'` | Attribute whose value changes. |
| `uuid` | `'6e232b15-f623-4bc3-8355-5ef54fd09633'` | Unique identifier used to distinguish the attribute modifier. |
| `name` | `'Garden'` | Name recorded on the modifier. |
| `amount` | `3` | Modifier magnitude interpreted according to the operation. |
| `operation` | `'addition'` | How the modifier changes the attribute. |

`item.addAttribute(id, uuid, name, amount, operation)` sets the luck modifier using a fixed UUID and additive operation.

## Example

```javascript
// Handle modifications to existing items.
ItemEvents.modification(event => {
	// Select diamond hoes and provide a modification callback.
	event.modify('minecraft:diamond_hoe', item => {
		// Pass the luck attribute ID, modifier UUID, name, amount and additive operation.
		item.addAttribute('minecraft:generic.luck','6e232b15-f623-4bc3-8355-5ef54fd09633','Garden',3,'addition')
	})
})
```

## What it does

The diamond hoe gained a luck modifier of three. The same amount appeared on its main-hand stack. `removeAttribute` takes the attribute and modifier UUID. Removing the same UUID twice left the second luck modifier intact. The held hoe still supplied its four-point bonus.
