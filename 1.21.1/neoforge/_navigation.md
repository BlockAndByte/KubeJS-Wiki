# Browse by task

## Get started

### Setup and first steps

- [Change the window title and icon](get-started/window-branding.md)
- [Set default options for new players](get-started/default-options.md)
- [Inspect the item in either hand](get-started/inspect-held-item.md)
- [Set up your scripts](get-started/index.md)
- [Find your Minecraft instance](get-started/installation.md)
- [Script folders](get-started/script-folders.md)
- [Your first script](get-started/first-script.md)
- [Find script errors](get-started/logs.md)
- [Reload or restart](get-started/reload.md)

### About this wiki

- [How we test](get-started/how-we-test.md)

## Change items and blocks

### Attributes

- [Choose how an attribute increase is colored](startup/attribute-sentiment.md)
- [Limit an attribute value](startup/attribute-range.md)

### Block behavior

- [Check fence gate waterlogging support](startup/fence-gate-waterlogging.md)
- [Check whether a block can take more water](startup/waterlogged-refill.md)
- [Give each block face its own inventory](startup/sided-inventories.md)
- [Open a block inventory on right-click](startup/inventory-block.md)
- [Rotate and mirror a block state](startup/rotate-block-state.md)
- [Set a block entity tick interval](startup/block-entity-frequency.md)
- [Spend a fixed amount of stored energy](startup/energy-cost.md)
- [Sync block entity data](startup/block-entity-sync.md)
- [Waterlog a block during placement](startup/placement-water.md)

### Blocks

- [Change the hardness of stone](startup/change-block-hardness.md)
- [Register a family of building blocks](startup/building-material.md)

### Creative tabs

- [Control which items appear in a creative tab](startup/creative-tab-visibility.md)
- [Add an item to a creative tab](startup/add-to-tab.md)
- [Create a creative inventory tab](startup/farming-tab.md)

### Crops

- [Choose the soil a crop needs](startup/field-crop.md)
- [Remove seed drops from a crop](startup/crop-seed-drops.md)

### Fluids

- [Choose still and flowing fluid textures](startup/fluid-textures.md)
- [Compare fluid stacks](server/compare-fluids.md)
- [Control how a fluid finds a drop](startup/fluid-flow-distance.md)
- [Create a lava stack](server/fluid-lava.md)
- [Create a water stack](server/fluid-water.md)
- [Set fluid behavior](startup/fluid-behavior.md)
- [Set fluid properties](startup/fluid-properties.md)

### Item stacks

- [Change the number of items in a stack](server/stack-count.md)
- [Check a tool ability callback](startup/tool-action-callback.md)
- [Check whether a component reset restores a value](startup/reset-modified-components.md)
- [Choose smithing template icons](startup/smithing-template-icons.md)
- [Combine item stack sets](server/item-stack-sets.md)
- [Compare stacks without comparing counts](server/ignore-count.md)
- [Control the attribute tooltip](startup/attribute-tooltip.md)
- [Make an item fire resistant](startup/fire-resistant.md)
- [Mark an existing item as unbreakable](startup/unbreakable-item.md)
- [Provide a default for a missing item component](startup/item-component-fallback.md)
- [Read a fallback from the component map](startup/component-default.md)
- [Read an item’s attack modifiers](startup/attack-modifiers.md)
- [Set an item’s crafting remainder](startup/crafting-remainder.md)
- [Set an item’s fuel time](startup/fuel-time.md)
- [Set lore on an existing item](startup/item-lore.md)
- [Set smithing template prompts](startup/smithing-template-text.md)
- [Set the color of an item bar](startup/bar-color.md)

### Items

- [Change nutrition for an existing food](startup/modify-food.md)
- [Register an edible item](startup/register-food.md)
- [Change a mod display name](startup/custom-mod-name.md)
- [Register an item](startup/register-item.md)
- [Set item texture layers](startup/item-texture-layers.md)

### Tool tiers

- [Create a tool tier from diamond](startup/farming-tier.md)
- [Set the breaking speed of shears](startup/quick-shears.md)

## Craft and change recipes

### Cooking

- [Add a blasting recipe](server/add-blasting.md)
- [Add a campfire recipe](server/add-campfire.md)
- [Add a smelting recipe](server/add-smelting.md)
- [Add a smoking recipe](server/add-smoking.md)

### Crafting

- [Load a shapeless recipe from JSON](server/custom-shapeless.md)
- [Change the result of one recipe](server/replace-recipe-output.md)
- [Replace one crafting ingredient](server/replace-recipe-input.md)
- [Add a shaped recipe](server/add-shaped.md)
- [Add a shapeless recipe](server/add-shapeless.md)

### Ingredients

- [Convert a sized ingredient to JSON](server/sized-json.md)
- [Exclude an ingredient](server/ingredient-except.md)
- [Match an ingredient by its components](server/component-ingredient.md)
- [Match both ingredients](server/ingredient-and.md)
- [Match either ingredient](server/ingredient-or.md)
- [Set the required ingredient count](server/ingredient-count.md)

### Inspect recipes

- [Count recipes after loading](server/count-recipes.md)
- [Export recipes from any mod as JSON](server/export-mod-recipes.md)
- [List available recipe types](server/all-recipe-types.md)
- [List recipe types in use](server/list-recipe-types.md)
- [Print sample recipes](server/print-recipe-samples.md)

### Recipe components

- [Append to a recipe ingredient list](server/append-ingredient.md)
- [Check a bundle of recipe functions](server/resolve-bundle.md)
- [Check support for an output chance](server/item-output-chance.md)
- [Count the original crafting slots](server/recipe-original-grid.md)
- [Distinguish numbers from numeric strings](server/number-priority.md)
- [Inspect shaped recipe keys](server/recipe-schema-keys.md)
- [Match items from a populated creative tab](server/creative-ingredient-matching.md)
- [Name a recipe key’s functions](server/recipe-key-names.md)
- [Read a recipe character](server/character-recipe-value.md)
- [Write a fluid amount](server/fluid-amounts.md)

### Recipe lookup

- [Check a loaded recipe for an ingredient](server/loaded-recipe-match.md)
- [Inspect a loaded recipe](server/recipe-holder.md)

### Recipe modifiers

- [Check recipe stage support](server/recipe-stage.md)
- [Choose which recipes count as special](server/special-recipe-flags.md)
- [Consume a crafting container](server/consume-ingredient.md)
- [Damage a tool during crafting](server/damage-ingredient.md)
- [Keep a crafting ingredient](server/keep-ingredient.md)
- [Match no recipes](server/false-recipe-filter.md)
- [Remove a recipe after loading](server/remove-after-loading.md)
- [Return an ingredient after crafting](server/return-first-diamond.md)
- [Return another item after crafting](server/replace-ingredient.md)
- [Set the final crafting result](server/finish-crafting-result.md)
- [Set the result of a shaped recipe](server/recipe-result-key.md)

### Recipe viewers

- [Add information to an item entry](server/viewer-item-info.md)
- [Choose components for viewer subtypes](server/viewer-component-subtypes.md)
- [Hide a fluid entry](server/viewer-hide-fluid.md)

### Workstations

- [Add a smithing recipe](server/add-smithing.md)
- [Add a stonecutting recipe](server/add-stonecutting.md)
- [Find the right recipe helper](server/recipe-helper-names.md)

## Customize the client

### Client lifecycle

- [Log a client connection](client/client-logged-in.md)

### Client resources

- [Look up a block texture](client/texture-atlas.md)

### Item models

- [Change an item model](client/stick-model.md)
- [Expose stack size to item models](startup/stack-size-property.md)
- [Expose tool damage to a diamond hoe model](startup/worn-hoe.md)

### Item tooltips

- [Add a tooltip line](client/add-tooltip-line.md)
- [Insert a tooltip line](client/insert-tooltip-line.md)
- [Read abbreviated stack counts](client/stack-count-format.md)
- [Replace a tooltip](client/clear-tooltip-lines.md)
- [Supply a dynamic tooltip line](client/dynamic-tooltip-line.md)

### Key bindings

- [Choose a default key](startup/key-names.md)
- [Find a key binding’s translation key](client/key-labels.md)

### Particles

- [Change particle velocity](client/particle-speed.md)
- [Run a callback on a particle tick](client/particle-tick.md)
- [Set particle opacity](client/particle-opacity.md)

### Recipe viewers

- [Compare recipe viewer callbacks](client/recipe-viewer-events.md)
- [Hide an item in a recipe viewer](client/hide-viewer-entry.md)

### Rendering

- [Draw an icon in the HUD](client/draw-icon.md)

### Verification tools

- [Check the image format for an item, block or fluid](client/web-image-formats.md)

## Manage loot and data

### Block drops

- [Change drops when a block breaks](server/edit-block-drops.md)

### Collections

- [Count values by key](server/counting-map.md)

### Composting

- [Set composting chance](server/compost-chance.md)

### Data conversion

- [Format a UUID without hyphens](server/format-uuid.md)
- [Read number provider bounds](server/number-provider-json.md)

### Dynamic registries

- [Register a jukebox song](server/register-song.md)
- [Register a painting from JSON](server/painting-json.md)
- [Set the size of a painting](server/painting-size.md)

### Item tags

- [Remove one item from all tags](server/remove-item-tags.md)
- [Clear one item tag](server/clear-one-tag.md)
- [Add an item to a tag](server/add-item-tag.md)
- [Filter an item tag with a regular expression](server/filter-planks.md)

### NBT

- [Read NBT from a network buffer](server/read-buffer-nbt.md)

### NeoForge data maps

- [Change furnace burn time](server/stick-fuel.md)
- [Check an item’s composting chance](server/compost-map.md)
- [Choose a fuel map overload](server/fuel-map-overloads.md)
- [Make an item compostable](server/compost-sticks.md)
- [Remove a compostable item](server/remove-apple-compost.md)
- [Remove a furnace fuel](server/remove-coal-fuel.md)
- [Set a monster room mob weight](server/dungeon-weight.md)
- [Set a parrot imitation sound](server/parrot-sound.md)
- [Set a raid hero gift table](server/raid-gift.md)
- [Set a vibration frequency](server/vibration-level.md)
- [Set the next oxidation stage](server/oxidation-stage.md)
- [Set the villager type for a biome](server/villager-style.md)
- [Set the waxed form of a block](server/wax-block.md)

### Registries

- [Find blocks in a tag](server/registry-filter.md)
- [Look up a block by registry ID](server/registry-lookup.md)

### Text

- [Remove deprecated text wrappers](server/text-component-wrappers.md)

## Manage world events

### Advancements

- [Find the parent of an advancement](server/advancement-parent.md)

### Block behavior

- [Cancel a farmland trampling event](server/cancel-trampling.md)
- [Read a detector signal](server/detector-signal.md)
- [Refresh a cached block state](server/refresh-block-cache.md)

### Blocks

- [Find a block by position](server/block-position.md)
- [List the states of a block](server/block-states.md)
- [Remove sticks from a barrel](server/remove-barrel-sticks.md)

### Commands

- [Check command permissions before troubleshooting a listener](server/command-permissions.md)
- [Command argument types](server/command-arguments.md)
- [Read a whole number in a command](server/double-number.md)

### Coordinates

- [Create a box centered on the origin](server/box-size.md)

### Entities

- [Run an effect callback on each tick](startup/recurring-effect.md)
- [Add an extra entity drop](server/extra-entity-drop.md)
- [Change a dropped item’s pickup delay](server/drop-delay.md)
- [Change damage before a hit](server/modify-damage-before-hit.md)
- [Combine movement speed modifiers](server/movement-speed.md)
- [Damage equipment in a specific slot](server/damage-equipment.md)
- [Filter an entity list by type](server/entity-type-filter.md)
- [Filter entities by distance](server/entity-distance.md)
- [Find a player in a level](server/find-entity.md)
- [Give a living entity a status effect](server/add-effect.md)
- [Mark a custom effect as instant](startup/instant-effect.md)
- [Read the location of an explosion](server/explosion-location.md)
- [Spawn an entity in a level](server/spawn-entity.md)

### Game rules

- [Read a game rule by name](server/read-game-rule.md)

### Players

- [Detect when a player eats an apple](server/food-eaten.md)
- [Replace a matching chat message](server/decorate-chat.md)
- [Avoid duplicate chest notifications](server/chest-callback-order.md)
- [Cancel a chat message](server/cancel-chat-message.md)
- [Capture and restore a player inventory](server/capture-inventory.md)
- [Change hunger and saturation](server/player-food.md)
- [Change player experience](server/player-xp.md)
- [Check item pickup during a custom chest menu](server/chest-pickup.md)
- [Check notification defaults](server/notification-defaults.md)
- [Check player inventory slot limits](server/inventory-limits.md)
- [Check player stage changes](server/stage-callbacks.md)
- [Choose which hand to handle on the first click](server/first-click-hands.md)
- [Choose who receives a chat message](server/chat-message.md)
- [Count respawns after death](server/count-death-returns.md)
- [Count stick clicks once when both hands hold sticks](server/right-click-main-hand.md)
- [Extract items from an inventory](server/extract-items.md)
- [Find an online player by UUID](server/player-by-uuid.md)
- [Greet a player](server/player-logged-in.md)
- [Handle chest menu clicks](server/chest-clicks.md)
- [Look through water with a ray trace](server/trace-fluid.md)
- [Open an inventory menu](server/inventory-gui.md)
- [Prevent diamond pickup](server/prevent-pickup.md)
- [Read a player’s statistics](server/player-stats.md)
- [Read the stack during pickup](server/item-pickup-stack.md)
- [Return a dropped tool](server/prevent-drop.md)
- [Send data between server and client](server/send-data.md)
- [Show a message above the hotbar](server/status-message.md)
- [Spawn particles near a player](server/spawn-particles.md)
- [Stop pigs from eating carrots](server/prevent-feeding.md)

### Scheduling

- [Convert milliseconds to game ticks](server/tick-duration.md)
- [Stop a repeating timer](server/repeat-callback.md)

### Verification tools

- [Check whether a mod is loaded](server/check-mod.md)
- [Inspect an item stack in the log](server/print-object.md)
- [List KubeJS events and script folders](server/dump-events.md)
- [List the IDs in a registry](server/dump-registry.md)
- [Log several values on separate lines](server/log-values.md)
- [Stop an event listener](server/control-event-listeners.md)

### World effects

- [Spawn lightning at a block](server/lightning.md)

# Browse by folder

- [Client scripts](client/index.md)
- [Server scripts](server/index.md)
- [Startup scripts](startup/index.md)
