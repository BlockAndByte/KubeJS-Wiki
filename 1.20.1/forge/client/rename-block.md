---
title: "Rename a block"
topic_id: core.client.rename-block
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rename-block.example1
---

Save this in `kubejs/client_scripts/rename-block.js`. Restart Minecraft.

## Syntax

`event.renameBlock(id, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:stone'` | Registered entry whose display name will be replaced. |
| `name` | `'Rock'` | Replacement display name. |

`event.renameBlock(id, name)` changes the displayed block name for this language.

## Example

```javascript
// Use the English locale and its language event.
ClientEvents.lang('en_us',event=>{
	// Pass the block ID and its new display name.
	event.renameBlock('minecraft:stone','Rock')
})
```

## What it does

The stone block item displayed Rock on the English client.
