---
title: "Set item texture layers"
topic_id: core.startup.item-texture-layers
kind: reference
folders:
  - startup_scripts
---

Inside an item registration, use `builder.texture(texture)` for a single image. The generated model uses `layer0`. For a vanilla diamond, the texture ID is `minecraft:item/diamond`.

| Method | Result in the generated item model |
| --- | --- |
| `texture(keys, texture)` | Assigned the same diamond texture to both `layer0` and `layer1`. The first argument is a list of layer names. |
| `textures(map)` | Assigned the diamond texture to `layer0` and the stick texture to `layer1` using a map of names to texture IDs. |
| `parentModel(id)` | Set the parent to `minecraft:item/handheld`. |
| `modelGenerator(callback)` | The callback set the parent to `minecraft:item/generated` and the first layer to the diamond hoe texture. |

## What it does

The client loaded the selected texture IDs and parent IDs from the generated model files. These checks cover the model data only.
