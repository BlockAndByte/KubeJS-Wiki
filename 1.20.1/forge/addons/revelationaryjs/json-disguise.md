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

## What it does

Tested with Revelationary 1.3.9, Sinytra Connector 1.0.0-beta.49 and Forgified Fabric API 0.92.6+1.11.15. The registry returned a stone pickaxe as the disguise for the iron pickaxe and linked it to Acquire Hardware. The stick remained undisguised. See the separate icon comparison for the rendered result.

```javascript
// Register a pickaxe disguise using a JSON object.
ServerEvents.revelation(event => {
	event.registerFromJson({
		advancement: 'minecraft:story/smelt_iron',
		items: {
			'minecraft:iron_pickaxe': 'minecraft:stone_pickaxe'
		}
	})
})
```
