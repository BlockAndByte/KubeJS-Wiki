---
title: "Find the translation key shared by a block and its item"
topic_id: core.startup.block-item-translation-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-item-translation-key.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/block-item-translation-key.js`

## Syntax

`event.create(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'woven_thread'` | Registry name for the new entry. |

`event.create(id).item(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'woven_bricks'` | Registry name for the new entry. |
| `callback` | `i => { … }` | Configures the item form of the registered block. |

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('item', event => {
	global.entryItem = event.create('woven_thread')
})
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	global.entryBlock = event.create('woven_bricks').item(i => {
		global.entryBlockItem = i
	})
})
```

## What it does

Read `builder.builderTranslationKey` for the generated key. An ordinary item used `item.kubejs.woven_thread`. Both a block and its item used `block.kubejs.woven_bricks`. The separate `translationKey` field was empty for these default names.
