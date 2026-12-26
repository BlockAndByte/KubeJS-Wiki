---
title: "Client scripts"
topic_id: core.client.index
kind: directory
directory: true
---

Folder: `kubejs/client_scripts/`

## Articles

### Recipe serializers

- [Check which crafting changes reach the client](recipe-sync.md)

### Commands

- [Check for script errors](../server/command-errors.md)
- [Check the typings command](../server/command-generate-typings.md)
- [Export registry and mod data](../server/command-export-registries.md)
- [Find KubeJS help links](../server/command-help.md)
- [List registered IDs](../server/command-dump-registry.md)
- [List tags and their contents](../server/command-list-tag.md)
- [Read or change the pack mode](../server/command-packmode.md)
- [Reload client scripts](command-reload-scripts.md)
- [Reload language data](command-reload-language.md)
- [Reload textures separately](command-reload-textures.md)

### Loot tables

- [Find exported loot tables](../server/export-loot-tables.md)

### Language and resources

- [Add an English language entry](language-entry.md)
- [Define a cube model](cube-model.md)
- [Generate a JSON asset](generate-asset.md)
- [Generate a flat item model](generated-item-model.md)
- [Generate a handheld item model](handheld-model.md)
- [Generate block state variants](block-variants.md)
- [Recolor a texture with a stencil](texture-stencil.md)
- [Register multiple language entries](language-map.md)
- [Rename a biome](rename-biome.md)
- [Rename a block](rename-block.md)
- [Rename an entity type](rename-entity.md)
- [Rename an item](rename-item.md)

### Client lifecycle

- [Access the client in a timer](timer-context.md)
- [Cancel a client timeout](cancel-timeout.md)
- [Detect a client login](login.md)
- [Find a client block by position](lookup-block.md)
- [Handle a client disconnect](logout.md)
- [List the names in an event group](list-event-names.md)
- [Repeat a client callback in ticks](repeat-ticks.md)
- [Request a notification from the server](request-toast.md)
- [Stop a repeating client timer](clear-interval.md)
- [Write a JSON resource through the generator](asset-generator-json.md)

### Debug display

- [Append to the left debug list](left-debug.md)
- [Append to the right debug list](right-debug.md)
- [Check whether debug information is visible](debug-visible.md)
- [Detect a painter update](painter-updated.md)
- [Read screen dimensions](paint-screen.md)

### Input

- [Detect a use click](first-right.md)
- [Detect an attack click](first-left.md)

### Item display

- [Add a line to all item tooltips](all-tooltips.md)
- [Add a tooltip line](add-tooltip.md)
- [Change text for advanced tooltips](advanced-tooltip.md)
- [Check block atlas support](atlas-sprite-registry.md)
- [Generate a block model](generator-block-model.md)
- [Generate an item model](generator-item-model.md)
- [Read modifier keys in tooltips](tooltip-keys.md)
- [Write a blockstate variant](generator-variant.md)
- [Write a multipart blockstate](generator-multipart.md)

### Screen drawing

- [Access the current drawing context](paint-frame-fields.md)
- [Align an overlay with the screen](paint-align.md)
- [Combine gradient colors](gradient-precedence.md)
- [Configure a Painter line](painter-line.md)
- [Configure an item in Painter](painter-item.md)
- [Create a Painter object by type](painter-factory.md)
- [Expand a Painter rectangle](painter-expand.md)
- [Group Painter objects](painter-children.md)
- [Identify a painted icon’s texture atlas](painted-atlas.md)
- [Move a multiline label](painter-text-lines.md)
- [Read Painter units during HUD drawing](hud-painter-units.md)
- [Read a Painter expression](painter-expression.md)
- [Remove a Painter object by ID](painter-remove.md)
- [Rotate a drawing](paint-rotate.md)
- [Select an atlas texture](painter-atlas.md)
- [Set a Painter variable](painter-variable.md)
- [Set texture coordinates for a rectangle](rectangle-uv.md)
- [Submit multiple Painter updates](painter-bulk.md)
- [Submit rectangles to the drawing buffer](paint-rectangle.md)
- [Update every Painter object](painter-all.md)

### Just Enough Items (JEI)

- [Add a tagged item in JEI](jei-add-items.md)
- [Add an information page in JEI](jei-information.md)
- [Distinguish JEI items by NBT](jei-subtypes.md)
- [Hide a crafting recipe in JEI](jei-remove-recipes.md)
- [Hide a recipe category in JEI](jei-remove-categories.md)
- [Hide an item in JEI](jei-hide-items.md)
- [Hide fluids in JEI](jei-hide-fluids.md)
- [Restore a fluid entry in JEI](jei-add-fluids.md)

### Roughly Enough Items (REI)

- [Add an information display in REI](rei-information.md)
- [Group related items in REI](rei-group-entries.md)
- [Hide a crafting recipe in REI](rei-remove-recipes.md)
- [Hide a recipe category in REI](rei-remove-categories.md)
- [Hide an item in REI](rei-hide.md)
