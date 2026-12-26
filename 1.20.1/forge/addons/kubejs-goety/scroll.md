---
title: "Register a Goety research scroll"
topic_id: addon.kubejs-goety.scroll
kind: guide
addon_id: kubejs-goety
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-goety.scroll.example1
---

Requires [KubeJS Goety 1.1.1+1.20.1](https://www.curseforge.com/minecraft/mc-mods/kubejs-goety).

`kubejs/startup_scripts/kubejs-goety_scroll.js`

## Syntax

`event.create(id, type).research(research)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'research_notes'` | The registry name for the new entry. |
| `type` | `'goety_research_scroll'` | Selects the builder type. |
| `research` | `'field_notes'` | Research entry required by this operation. |

## Example

```javascript
// Register a research scroll with a research ID.
StartupEvents.registry('item', event => {
	// Use research_notes as the item ID and goety_research_scroll for its type.
	event.create('research_notes', 'goety_research_scroll').research('field_notes')
})
```

## What it does

The item registry contains `kubejs:research_notes`. The builder requires a research ID. This example registers the item only.
