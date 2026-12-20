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

### Ingredients

- [Check an ingredient after recipe synchronization](synced-ingredient-tests.md)
- [Check ingredient matches after JSON conversion](ingredient-json.md)
- [Match items from a creative tab](creative-tab-ingredient.md)

### Commands

- [Check for script errors](../server/command-errors.md)
- [Check the typings command](../server/command-generate-typings.md)
- [Export registry and mod data](../server/command-export-registries.md)
- [Find KubeJS help links](../server/command-help.md)
- [List registered IDs](../server/command-dump-registry.md)
- [List tags and their contents](../server/command-list-tag.md)
- [Open the client diagnostics screen](command-client-errors.md)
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
- [Generate a multipart block state](multipart-state.md)
- [Generate block state variants](block-variants.md)
- [Keep metadata when recoloring a stencil](stencil-metadata.md)
- [Read the parts of a language key](language-key-fields.md)
- [Recolor a texture with a stencil](texture-stencil.md)
- [Register multiple language entries](language-map.md)
- [Rename a biome](rename-biome.md)
- [Rename a block](rename-block.md)
- [Rename an entity type](rename-entity.md)
- [Rename an item](rename-item.md)
- [Set the game window icon](pack-window-icons.md)

### Client lifecycle

- [Access the client in a timer](timer-context.md)
- [Cancel a client timeout](cancel-timeout.md)
- [Count client ticks](tick.md)
- [Detect a client login](login.md)
- [Find a client block by position](lookup-block.md)
- [Handle a client disconnect](logout.md)
- [List the names in an event group](list-event-names.md)
- [Open and close the inventory screen](current-screen.md)
- [Read a client setting](read-config.md)
- [Read menu background settings](menu-values.md)
- [Read the client player's script type](script-type.md)
- [Repeat a client callback in ticks](repeat-ticks.md)
- [Request a notification from the server](request-toast.md)
- [Send a command from the client](command.md)
- [Set the window title](window-title.md)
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
- [Identify the local player](identify-self.md)
- [Identify the recipe book button texture](button-texture.md)
- [Read idle keyboard state](modifier-keys.md)

### Item display

- [Add a line to all item tooltips](all-tooltips.md)
- [Add a tooltip line](add-tooltip.md)
- [Change text for advanced tooltips](advanced-tooltip.md)
- [Check block atlas support](atlas-sprite-registry.md)
- [Check tooltip handling for empty stacks](tooltip-empty.md)
- [Display a tag shared by registries](tag-instance.md)
- [Generate a block model](generator-block-model.md)
- [Generate an item model](generator-item-model.md)
- [Leave a tint layer unchanged](null-tint.md)
- [Read a combined tag label](tag-instance-label.md)
- [Read modifier keys in tooltips](tooltip-keys.md)
- [Write a blockstate variant](generator-variant.md)
- [Write a multipart blockstate](generator-multipart.md)

### Screen drawing

- [Access the current drawing context](paint-frame-fields.md)
- [Align a notification item icon](toast-icon-offset.md)
- [Align an item with a texture](item-center.md)
- [Align an overlay with the screen](paint-align.md)
- [Choose a gradient direction](painter-gradient-direction.md)
- [Choose where Painter draws](painter-draw-mode.md)
- [Combine gradient colors](gradient-precedence.md)
- [Compare formatted and raw text](text-pixels.md)
- [Configure a Painter line](painter-line.md)
- [Configure an item in Painter](painter-item.md)
- [Create a Painter object by type](painter-factory.md)
- [Draw an opaque black rectangle](opaque-black.md)
- [Expand a Painter rectangle](painter-expand.md)
- [Group Painter objects](painter-children.md)
- [Hide a Painter object independently](group-visibility.md)
- [Identify a painted icon’s texture atlas](painted-atlas.md)
- [Isolate drawing transforms](paint-matrix.md)
- [Keep Painter objects in a separate collection](painter-storage.md)
- [Measure a notification](toast-dimensions.md)
- [Mirror a texture horizontally](mirror-texture.md)
- [Move a multiline label](painter-text-lines.md)
- [Position adjacent rectangles](rectangle-pixels.md)
- [Read Painter units during HUD drawing](hud-painter-units.md)
- [Read a Painter expression](painter-expression.md)
- [Read a Painter value or expression](painter-unit-default.md)
- [Remove a Painter object by ID](painter-remove.md)
- [Rotate a drawing](paint-rotate.md)
- [Scale a group of screen objects](group-layout.md)
- [Select an atlas texture](painter-atlas.md)
- [Send a local overlay message](local-overlay.md)
- [Set a Painter variable](painter-variable.md)
- [Set and reset the shader tint](shader-color.md)
- [Set line spacing for Painter text](line-spacing.md)
- [Set texture coordinates for a rectangle](rectangle-uv.md)
- [Show an object only in an open menu](painter-mode-visibility.md)
- [Start a vertex buffer](vertex-buffer.md)
- [Style a notification](toast-style.md)
- [Submit multiple Painter updates](painter-bulk.md)
- [Submit rectangles to the drawing buffer](paint-rectangle.md)
- [Supply texture coordinates for a vertex](texture-vertices.md)
- [Update every Painter object](painter-all.md)
- [Use a texture for a toast icon](toast-texture.md)
- [Use an atlas sprite for a toast](toast-atlas.md)
- [Write a local chat line](local-chat.md)

### Just Enough Items (JEI)

- [Add a tagged item in JEI](jei-add-items.md)
- [Add an information page in JEI](jei-information.md)
- [Distinguish JEI items by NBT](jei-subtypes.md)
- [Filter JEI entries by unique ID](jei-hide-custom.md)
- [Hide a crafting recipe in JEI](jei-remove-recipes.md)
- [Hide a recipe category in JEI](jei-remove-categories.md)
- [Hide an item in JEI](jei-hide-items.md)
- [Hide fluids in JEI](jei-hide-fluids.md)
- [Restore a fluid entry in JEI](jei-add-fluids.md)

### Roughly Enough Items (REI)

- [Add an information display in REI](rei-information.md)
- [Add an item to REI](rei-add.md)
- [Group related items in REI](rei-group-entries.md)
- [Hide a crafting recipe in REI](rei-remove-recipes.md)
- [Hide a recipe category in REI](rei-remove-categories.md)
- [Hide an item in REI](rei-hide.md)
