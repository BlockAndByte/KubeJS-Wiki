---
title: "Generate a JSON asset"
topic_id: core.client.generate-asset
kind: guide
folders:
  - client_scripts
examples:
  - core.client.generate-asset.example1
---

Save this in `kubejs/client_scripts/generate-asset.js`. Restart Minecraft.

```javascript
// Generate a client resource.
ClientEvents.highPriorityAssets(event => {
	// Pass a namespaced asset path and its JSON contents.
	event.add('kubejs:checks/probe', {value:17})
})
```

## What it does

The client resource manager found `kubejs:checks/probe.json` after loading. The generator adds the JSON extension. For a raw resource, `event.generator.add` takes an ID and a supplier of Java bytes. Two reads returned the same bytes by default and with the optional third argument set to `false`. With `true`, each read called the supplier again. A plain JavaScript array failed the byte-array conversion.
