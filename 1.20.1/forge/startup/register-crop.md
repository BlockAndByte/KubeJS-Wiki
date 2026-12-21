---
title: "Choose the maximum crop age"
topic_id: core.startup.register-crop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-crop.example1
---

Save this in `kubejs/startup_scripts/register-crop.js`. Restart the server.

## Syntax

`event.create(id, type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'trial_crop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |

Builder calls in order — `.age(3)`, `.crop('minecraft:carrot')`, `.dropSeed(false)`.

## Example

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Give the ID and crop type, then select age, crop item and seed setting.
	event.create('trial_crop', 'crop').age(3).crop('minecraft:carrot').dropSeed(false)
})
```

## What it does

The crop had four possible ages, zero through three. In a separate drop check with seeds disabled, an immature crop dropped nothing. At age three, `crop` with a carrot alone and `crop` with a potato and chance `1` both produced their items. A beetroot with chance `0` never dropped. A shape builder with maximum age 3 returned four entries. Heights 4 and 16 corresponded to one quarter of a block and one full block. Copy the returned list into a Java `ArrayList` if direct access fails in Rhino. The texture key `2.0` selected the image for growth stage 2.
