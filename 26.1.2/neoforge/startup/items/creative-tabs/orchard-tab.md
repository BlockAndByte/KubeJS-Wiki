---
title: "Create a creative tab with two items"
topic_id: core.startup.orchard-tab
kind: guide
checked_kubejs: 26.1.2-8.0.9
folders:
  - startup_scripts
examples:
  - core.startup.orchard-tab.example1
---

Group an apple and a carrot in a separate tab.

Save this in `kubejs/startup_scripts/orchard-tab.js`. Restart Minecraft and open a world.

## Syntax

`StartupEvents.registry(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'creative_mode_tab'` | Selects the creative tab registry. |
| `callback` | `event => { … }` | Registers the new tab. |

`event.create(id).displayName(name).icon(icon).content(content)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'orchard'` | Names the tab kubejs:orchard. |
| `name` | `'Orchard'` | Sets the display label. |
| `icon` | `() => Item.of('minecraft:apple')` | Supplies the tab icon. |
| `content` | `() => ['minecraft:apple', 'minecraft:carrot']` | Supplies the two item IDs. |

## Example

```javascript
// Choose the registry and supply the creation callback.
StartupEvents.registry('creative_mode_tab', event => {
  event.create('orchard')
    .displayName('Orchard')
    .icon(() => Item.of('minecraft:apple'))
    .content(() => ['minecraft:apple', 'minecraft:carrot'])
})
```

## What it does

The tab lookup found two display entries after rebuilding the tab contents. The check counted entries and did not inspect the rendered icon.
