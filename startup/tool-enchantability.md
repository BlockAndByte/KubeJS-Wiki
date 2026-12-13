---
layout: wiki
title: "Set tool enchantability"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:tool_enchantability', 'hoe').modifyTier(tier => tier.setEnchantmentValue(19))
})
```

## What it does

The hoe’s enchantable component reports a value of 19.
