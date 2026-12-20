---
title: "Mark a namespace's serializers as special"
topic_id: core.server.flag-special-mod
kind: guide
folders:
  - server_scripts
examples:
  - core.server.flag-special-mod.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/flag-special-mod.js`

```javascript
// Mark a namespace's serializers as special.
ServerEvents.specialRecipeSerializers(event => {
	event.addSpecialMod('minecraft')
})
```

## What it does

Calling `event.addSpecialMod('minecraft')` made the serializer manager report the diamond hoe, armor dyeing and iron smelting recipes as special. Applying the namespace flag on a separate manager affected both recipes without changing the active manager.
