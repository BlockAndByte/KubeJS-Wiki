---
title: Register a compound aspect
topic_id: addon.kubejs-thaumaturge.thaumaturge-aspect-data
kind: guide
addon_id: kubejs-thaumaturge
folders:
  - server_scripts
examples:
  - addon.kubejs-thaumaturge.thaumaturge-aspect-data.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Load the world after saving this script so the aspect can enter the registry.

## Syntax

`ThaumaturgeData.aspect(event, id, definition)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `id` | `'kubejs:sky_test'` | Identifies the entry. |
| `definition` | `{ tag: 'sky_test', color: 3368601, components: ['thaumaturge:aer', 'thaumaturge:ordo'] }` | Properties assigned to the new aspect. |

`ThaumaturgeData.aspect(event, id, definition)` takes the data event, a new aspect ID and a definition containing its tag, color and components.

## Example

```javascript
// Generate the aspect definition after the mods supply their data.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Combine air and order under a new aspect ID.
	// Event, ID, json.
	ThaumaturgeData.aspect(event, 'kubejs:sky_test', {
		tag: 'sky_test',
		color: 3368601,
		components: ['thaumaturge:aer', 'thaumaturge:ordo']
	})
})
```

## What it does

The world registry contains the compound aspect with the supplied tag, color and two components. The script registers the aspect without giving you an item. In a separate hotbar check, crystals made with this aspect appeared blue alongside yellow Aer and orange Ignis crystals.
