---
title: "Check an item name override"
topic_id: addon.kubejs-assets-override.label
kind: guide
addon_id: kubejs-assets-override
section: Addons
folders:
  - client_scripts
examples:
  - addon.kubejs-assets-override.label.example1
---

Requires [KubeJS Assets Override 1.0](https://www.curseforge.com/minecraft/mc-mods/kubejs-assets-override/files/8712360).

`kubejs/client_scripts/kubejs-assets-override_label.js`

## Syntax

`Text.translate(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'item.minecraft.diamond_hoe'` | Key to look up or store. |

`Text.translate(key).string` reads the localized name when the player joins. The language file below supplies the replacement.

## Example

Save `{"item.minecraft.diamond_hoe":"Harvest Hoe"}` in `kubejs/assets/minecraft/lang/en_us.json`. Merge the entry into any existing language file.

```javascript
// Report the name supplied by the active language file.
ClientEvents.loggedIn(event => {
	console.info(Text.translate('item.minecraft.diamond_hoe').string)
})
```

## What it does

With US English selected, the example logs Harvest Hoe when the player joins.
