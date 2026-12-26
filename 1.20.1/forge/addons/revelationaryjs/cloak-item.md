---
title: "Register an item disguise"
topic_id: addon.revelationaryjs.cloak-item
kind: guide
addon_id: revelationaryjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.revelationaryjs.cloak-item.example1
---

Requires [RevelationaryJS 2001forge-1.1.0](https://www.curseforge.com/minecraft/mc-mods/revelationaryjs/files/5109611).

`kubejs/server_scripts/revelationaryjs_cloak-item.js`

Tested with Revelationary 1.3.9, Sinytra Connector 1.0.0-beta.49 and Forgified Fabric API 0.92.6+1.11.15.

## Syntax

`ServerEvents.revelation(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.revelation` fires. |

## Example

```javascript
// Register a disguise for an item.
ServerEvents.revelation(event => {
	// Use the diamond advancement and supply a function that sets the disguise.
	event.register('minecraft:story/mine_diamond', builder => {
		// Show a wooden hoe in place of the diamond hoe.
		builder.cloakItem('minecraft:diamond_hoe', 'minecraft:wooden_hoe')
	})
})
```

## What it does

The registry associated the diamond hoe with the wooden hoe and the Diamonds! advancement. This checks the registered item pair. See the [icon comparison](disguise-icons.md) for the rendered result.
