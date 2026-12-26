---
title: "Read a prospecting pick result"
topic_id: addon.kubejs-tfc.read-a-prospecting-pick-result
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.read-a-prospecting-pick-result.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_read-a-prospecting-pick-result.js`. Restart Minecraft.

## Syntax

`event.prospectResult` identifies the sample outcome.

## Example

```javascript
// Report the outcome of a prospecting pick sample.
TFCEvents.prospect(event => {
	console.info('Prospecting result: ' + event.prospectResult.name())
})
```

## What it does

Using a copper prospecting pick on isolated granite triggered the event once with no nearby ore. The result was `NOTHING`, while `event.block` still identified the sampled granite.
