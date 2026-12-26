---
title: "Detect model registration"
topic_id: addon.kubejs-gt-dynamic-render.models
kind: guide
addon_id: kubejs-gt-dynamic-render
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-gt-dynamic-render.models.example1
---

Requires [KubeJS GT Dynamic Render 0.2.2](https://www.curseforge.com/minecraft/mc-mods/kubejs-gt-dynamic-render/files/7454120).

`kubejs/startup_scripts/kubejs-gt-dynamic-render_models.js`

## Syntax

`GTRenderJSEvents.registerModelsForRender(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `GTRenderJSEvents.registerModelsForRender` fires. |

## Example

```javascript
// Detect the model registration callback at startup.
GTRenderJSEvents.registerModelsForRender(event => {
	global.hasRenderModels = true
})
```

## What it does

The startup event set `global.hasRenderModels` to true. The check establishes callback delivery only.
