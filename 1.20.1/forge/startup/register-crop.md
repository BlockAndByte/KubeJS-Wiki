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

`event.create(id, type).age(age).crop(item).dropSeed(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'trial_crop'` | The registry name for the new entry. |
| `type` | `'crop'` | Selects the builder type. |
| `age` | `3` | Highest growth stage to register for the crop. |
| `item` | `'minecraft:carrot'` | Item harvested from the crop. |
| `enabled` | `false` | Controls whether the crop drops seeds. |

## Example

```javascript
// Select the block registry and supply its callback.
StartupEvents.registry('block', event => {
	// Give the ID and crop type, then select age, crop item and seed setting.
	event.create('trial_crop', 'crop').age(3).crop('minecraft:carrot').dropSeed(false)
})
```

### Example with optional settings

Replace `event.create('trial_crop', 'crop')` with the following expression. Keep the rest of the chain in place.

`event.create('trial_crop', 'crop').hardness(2).resistance(6)`

- `.hardness(2)` Sets the mining hardness to 2.
- `.resistance(6)` Sets blast resistance to 6.

## What it does

The crop had four possible ages, zero through three. In a separate drop check with seeds disabled, an immature crop dropped nothing. At age three, `crop` with a carrot alone and `crop` with a potato and chance `1` both produced their items. A beetroot with chance `0` never dropped. A shape builder with maximum age 3 returned four entries. Heights 4 and 16 corresponded to one quarter of a block and one full block. Copy the returned list into a Java `ArrayList` if direct access fails in Rhino. The texture key `2.0` selected the image for growth stage 2.

## Related tasks

- [Adjust growth](crop-growth.md)
- [Choose the shape by stage](crop-shape.md)
