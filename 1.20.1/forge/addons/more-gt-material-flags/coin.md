---
title: "Check the coin material flag"
topic_id: addon.more-gt-material-flags.coin
kind: guide
addon_id: more-gt-material-flags
section: Addons
folders:
  - startup_scripts
examples:
  - addon.more-gt-material-flags.coin.example1
---

Requires [More GT Material Flags 0.1.0](https://www.curseforge.com/minecraft/mc-mods/more-gt-material-flags/files/8149615).

`kubejs/startup_scripts/more-gt-material-flags_coin.js`

## Syntax

`MoreGTMaterialFlags.GENERATE_COIN != null`

The expression checks whether the flag is available. The script saves the Boolean result in `global.hasCoinFlag`.

## Example

```javascript
// Check whether the coin material flag is available.
global.hasCoinFlag = MoreGTMaterialFlags.GENERATE_COIN != null
```

## What it does

`global.hasCoinFlag` was true at startup. Reading the flag does not apply it to any material.
