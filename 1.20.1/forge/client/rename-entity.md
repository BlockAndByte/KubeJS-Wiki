---
title: "Rename an entity type"
topic_id: core.client.rename-entity
kind: guide
folders:
  - client_scripts
examples:
  - core.client.rename-entity.example1
---

Save this in `kubejs/client_scripts/rename-entity.js`. Restart Minecraft.

## Syntax

`event.renameEntity(id, name)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:pig'` | Registered entry whose display name will be replaced. |
| `name` | `'Hog'` | Replacement display name. |

`event.renameEntity(id, name)` changes the translation for the entity type. It does not name an individual mob.

## Example

```javascript
// Use the English locale and its language event.
ClientEvents.lang('en_us',event=>{
	// Pass the entity type ID and its new display name.
	event.renameEntity('minecraft:pig','Hog')
})
```

## What it does

The English name associated with the pig entity type changed to Hog.
