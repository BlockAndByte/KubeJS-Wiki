---
title: "Register an item disguise from JSON"
topic_id: addon.revelationaryjs.json-disguise
kind: guide
addon_id: revelationaryjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.revelationaryjs.json-disguise.example1
---

Requires [RevelationaryJS 2001forge-1.1.0](https://www.curseforge.com/minecraft/mc-mods/revelationaryjs/files/5109611).

`kubejs/server_scripts/revelationaryjs_json-disguise.js`

Tested with Revelationary 1.3.9, Sinytra Connector 1.0.0-beta.49 and Forgified Fabric API 0.92.6+1.11.15.

## Syntax

`event.registerFromJson(data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `data` | `{ advancement: 'minecraft:story/smelt_iron', items: { 'minecraft:iron_pickaxe': 'minecraft:stone_pickaxe' } }` | Data supplied to the call. |

`event.registerFromJson(data)` reads the unlocking advancement from `advancement`. Each entry in `items` maps the real item to its disguise.

## Example

```javascript
// Register a pickaxe disguise using a JSON object.
ServerEvents.revelation(event => {
	// Use Acquire Hardware to reveal the iron pickaxe behind the stone icon.
	event.registerFromJson({
		advancement: 'minecraft:story/smelt_iron',
		items: {
			'minecraft:iron_pickaxe': 'minecraft:stone_pickaxe'
		}
	})
})
```

## What it does

The registry returned a stone pickaxe as the disguise for the iron pickaxe and linked it to Acquire Hardware. The stick remained undisguised. See the [icon comparison](disguise-icons.md) for the rendered result.
