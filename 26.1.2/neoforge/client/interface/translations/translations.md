---
title: Add English translations
topic_id: core.client.translations
kind: guide
folders:
  - client_scripts
examples:
  - core.client.translations.example
section: Client scripts
related:
  - core.startup.custom-mod-name
---

**Folder** [`kubejs/client_scripts/`](../../index.md)

## Syntax

`event.add(key, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'example.single'` | Translation key used to find the localized text. |
| `text` | `'Single'` | Text to display. |

`event.add(namespace, key, text)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'example'` | Namespace that owns the entry. |
| `key` | `'example.named'` | Translation key used to find the localized text. |
| `text` | `'Named'` | Text to display. |

`event.addAll(entries)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `entries` | `{ 'example.first': 'First', 'example.second': 'Second' }` | Entries to include in the collection. |

`event.addAll(namespace, map)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `namespace` | `'example'` | Namespace that owns the entry. |
| `map` | `{ 'example.third': 'Third' }` | Translation keys paired with their localized text. |

`ClientEvents.lang(locale, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `locale` | `'en_us'` | The language code to update. |
| `callback` | `event => { … }` | Runs when `ClientEvents.lang` fires. |

`event.lang()`

Inside `ClientEvents.lang`, use `add(key, text)` for a single entry or `addAll(entries)` for a group. Both forms also accept a namespace before the other arguments.

`event.add('example.single', 'Single')` Translation key, displayed text.

## Example

```javascript
// Handle ClientEvents.lang with the callback below.
// Lang code, text.
ClientEvents.lang('en_us', event => {
	// Add the entries configured below.
	// Translation key, displayed text.
	event.add('example.single', 'Single')
	// Add the entries configured below.
	// Namespace, translation key, displayed text.
	event.add('example', 'example.named', 'Named')
	// Add all using the values below.
	event.addAll({ 'example.first': 'First', 'example.second': 'Second' })
	// Add all using the values below.
	// Namespace, translations.
	event.addAll('example', { 'example.third': 'Third' })
	// Add the entries configured below.
	// Translation key, displayed text.
	event.add('item.minecraft.diamond_hoe', 'Garden Hoe')
	// Rename block using the values below.
	// Block, name.
	event.renameBlock('minecraft:stone', 'Grey Stone')
	// Rename entity using the values below.
	// ID, name.
	event.renameEntity('minecraft:cow', 'Dairy Cow')
	// Rename biome using the values below.
	// ID, name.
	event.renameBiome('minecraft:plains', 'Grassland')
	// Painting using the values below.
	// Painting ID, title, author.
	event.painting('minecraft:kebab', 'Lunch', 'Artist')
	console.info('LANG_RAW ' + event.lang() + ' ' + event.map().size())
})
```

## What it does

Adds a single translation with `add` or several with `addAll`. Both accept an optional namespace as the first argument. In US English the hoe became **Garden Hoe**, stone became **Grey Stone**, the cow became **Dairy Cow** and the plains became **Grassland**. The painting title became **Lunch** and the author **Artist**. The last line prints the language and current translation map size.

## Issues

> Calling `event.renameItem('minecraft:diamond_hoe', 'Garden Hoe')` during initial loading raised `Components not bound yet` in this build. The example uses the item translation key directly, which worked at startup.
