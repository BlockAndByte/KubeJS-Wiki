---
title: "Parse a chemical stack from text"
topic_id: addon.kubejs-mekanism.parse-a-chemical-stack-from-text
kind: guide
addon_id: kubejs-mekanism
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-mekanism.parse-a-chemical-stack-from-text.example1
---

Requires [KubeJS Mekanism 2101.1.7-build.18](overview.md).

Save this in `kubejs/server_scripts/kubejs-mekanism_parse-a-chemical-stack-from-text.js`. Restart Minecraft.

## Syntax

`readStack(reader)` parses an amount followed by a chemical ID. `getOrThrow()` raises an error if parsing failed.

## Example

```javascript
// Read an amount and chemical ID from a string.
ServerEvents.loaded(event => {
	// Load the reader used by Minecraft commands.
	const Reader = Java.loadClass('com.mojang.brigadier.StringReader')
	// Read 250 units of hydrogen and unwrap the successful result.
	const stack = MekanismChemical.readStack(new Reader('250x mekanism:hydrogen')).getOrThrow()
	console.info('Parsed amount: ' + stack.amount)
})
```

## What it does

The parser read 250 units of hydrogen. Omitting the amount gave 1,000 units. Zero was rejected.
