---
title: Store entity data in a bucket
topic_id: core.server.guide-parts-bucket
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-parts-bucket.example
section: Server scripts
related:
  - core.server.guide-parts-name
  - core.server.guide-parts-food
  - core.server.data-component-empty-map
  - core.server.data-component-empty-patch
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. Changes apply only to the temporary stack.

## Syntax

`Item.of(item, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:cod_bucket'` | The item ID or stack to use. |
| `properties` | `{ 'minecraft:bucket_entity_data': { Age: 1 } }` | The values to apply to this stack. |

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:cod_bucket', { 'minecraft:bucket_entity_data': { Age: 1 } })
	console.info(
		'Store entity data in a bucket = ' + (stack.get('minecraft:bucket_entity_data') != null)
	)
})
```

## What it does

Supplies an Age field in a cod bucket’s entity data. The getter confirms component presence only.
