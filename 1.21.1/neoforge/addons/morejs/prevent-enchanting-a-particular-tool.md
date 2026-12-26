---
title: "Prevent enchanting a particular tool"
topic_id: addon.morejs.prevent-enchanting-a-particular-tool
kind: guide
addon_id: morejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.morejs.prevent-enchanting-a-particular-tool.example1
---

Requires [MoreJS 1.21.1-0.16.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/morejs_prevent-enchanting-a-particular-tool.js`. Restart Minecraft.

## Syntax

`MoreJS.isEnchantable(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Determines whether the stack accepts enchantments. |

`MoreJS.isEnchantable(callback)` receives the table item and an editable `isEnchantable` flag.

## Example

```javascript
// Disable enchanting for diamond pickaxes at the table.
MoreJS.isEnchantable(event => {
	if (event.item.id != 'minecraft:diamond_pickaxe') return
	if (event.isEnchantable) event.isEnchantable = false
})
```

## What it does

With lapis and enough levels the table refused the diamond pickaxe. An iron pickaxe still accepted the first offer.
