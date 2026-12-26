---
title: "Write a JSON resource through the generator"
topic_id: core.client.asset-generator-json
kind: guide
folders:
  - client_scripts
examples:
  - core.client.asset-generator-json.example1
---

Load this client script before joining the test world.

`kubejs/client_scripts/asset-generator-json.js`

## Syntax

`event.generator.json(id, object)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `Utils.id('kubejs:checks/direct')` | Resource identifier that determines where the JSON is written. |
| `object` | `{ audit: 37 }` | Contents to write to the JSON resource. |

Supply a resource ID without the extension and the JSON value to write in the high-priority asset callback.

## Example

```javascript
// Write a JSON resource through the generator.
ClientEvents.highPriorityAssets(event => {
	// Write a JSON resource through the generator.
	event.generator.json(Utils.id('kubejs:checks/direct'), { audit: 37 })
})
```

## What it does

Call event.generator.json with the resource ID and JSON object during ClientEvents.highPriorityAssets. The client read the same numeric value from the generated file with a .json extension.
