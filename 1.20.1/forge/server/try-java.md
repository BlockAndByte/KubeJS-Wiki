---
title: "Check whether a Java class is available"
topic_id: core.server.try-java
kind: guide
folders:
  - server_scripts
examples:
  - core.server.try-java.example1
---

Save this in `kubejs/server_scripts/try-java.js`. Start the server.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

## Example

```javascript
// Check class availability at server startup.
ServerEvents.loaded(event => {
	// Load the Minecraft item stack class.
	const loaded=Java.tryLoadClass('net.minecraft.world.item.ItemStack')
	// Compare it with an intentionally absent class.
	const absent=Java.tryLoadClass('net.minecraft.world.item.NoSuchItemStack')
})
```

## What it does

The ItemStack class was available. For the missing class, `Java.tryLoadClass()` returned a null-like value without interrupting the script.
