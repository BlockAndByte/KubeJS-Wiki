---
title: "Register sandpaper"
topic_id: addon.kubejs-create.sandpaper
kind: guide
addon_id: kubejs-create
section: Addons
folders:
  - startup_scripts
examples:
  - addon.kubejs-create.sandpaper.example1
---

Requires [KubeJS Create 2001.3.0-build.8+forge](https://modrinth.com/mod/kubejs-create/version/5vppyenb).

`kubejs/startup_scripts/kubejs-create_sandpaper.js`

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'fine_paper'` | The registry name for the new entry. |
| `type` | `'create:sandpaper'` | Selects the builder type. |

## Example

```javascript
// Register a sandpaper item at startup.
StartupEvents.registry('item', event => {
	// Use fine_paper for the ID and create:sandpaper for the item type.
	event.create('fine_paper', 'create:sandpaper')
})
```

## What it does

The new sandpaper is registered as `kubejs:fine_paper` on the client.
