---
title: Quote strings for text NBT
topic_id: core.server.guide-quotes-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-quotes-id.example
section: Server scripts
related:
  - core.server.nbt-decimals
  - core.server.nbt-integers
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log.

## Syntax

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`NBTTools.quoteAndEscape(builder, 'minecraft:diamond_hoe')` Destination, text.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the NBTUtils Java class.
	const NBTTools = Java.loadClass('dev.latvian.mods.kubejs.util.NBTUtils')
	// Load the StringBuilder Java class.
	const Builder = Java.loadClass('java.lang.StringBuilder')
	// Create the builder object used below.
	const builder = new Builder()
	// Destination, text.
	NBTTools.quoteAndEscape(builder, 'minecraft:diamond_hoe')
	console.info('Quote strings for text NBT = ' + builder.toString())
})
```

## What it does

The helper appends quoted text to a string builder. Each of these inputs was surrounded with single quotes. This example does not cover embedded quotes.

| Input | Quoted text |
| --- | --- |
| `"apple"` | `'apple'` |
| `"golden apple"` | `'golden apple'` |
| `"minecraft:diamond_hoe"` | `'minecraft:diamond_hoe'` |
| `""` | `''` |
| `"17"` | `'17'` |
| `"café"` | `'café'` |
| `"{test:1}"` | `'{test:1}'` |
| `"a/b"` | `'a/b'` |
| `"one,two"` | `'one,two'` |
| `"[1,2]"` | `'[1,2]'` |
| `"true"` | `'true'` |
| `"one-two"` | `'one-two'` |
