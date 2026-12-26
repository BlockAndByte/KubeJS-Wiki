---
title: Choose a jukebox song
topic_id: core.startup.item-jukebox
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-jukebox.example
section: Startup scripts
related:
  - core.startup.item-remainder
  - core.startup.item-color
  - core.startup.item-rarity
  - core.startup.item-custom-name
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).jukeboxPlayable(jukeboxPlayable)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_jukebox'` | Registry name for the new entry. |
| `jukeboxPlayable` | `'minecraft:cat'` | Jukebox song associated with this item. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_jukebox with the settings below.
	event.create('kubejs:item_jukebox').jukeboxPlayable('minecraft:cat')
})
```

## What it does

The jukebox component references the vanilla `minecraft:cat` song.
