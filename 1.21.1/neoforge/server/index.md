---
title: "Server scripts"
topic_id: core.server.index
kind: directory
directory: true
---

Folder: `kubejs/server_scripts/`

## Articles

### Advancements

- [Find the parent of an advancement](advancement-parent.md)

### Block behavior

- [Cancel a farmland trampling event](cancel-trampling.md)
- [Read a detector signal](detector-signal.md)
- [Refresh a cached block state](refresh-block-cache.md)

### Block drops

- [Change drops when a block breaks](edit-block-drops.md)

### Blocks

- [Find a block by position](block-position.md)
- [List the states of a block](block-states.md)
- [Remove sticks from a barrel](remove-barrel-sticks.md)

### Collections

- [Count values by key](counting-map.md)

### Commands

- [Check command permissions before troubleshooting a listener](command-permissions.md)
- [Command argument types](command-arguments.md)
- [Read a whole number in a command](double-number.md)

### Composting

- [Set composting chance](compost-chance.md)

### Cooking

- [Add a blasting recipe](add-blasting.md)
- [Add a campfire recipe](add-campfire.md)
- [Add a smelting recipe](add-smelting.md)
- [Add a smoking recipe](add-smoking.md)

### Coordinates

- [Create a box centered on the origin](box-size.md)

### Crafting

- [Load a shapeless recipe from JSON](custom-shapeless.md)
- [Change the result of one recipe](replace-recipe-output.md)
- [Replace one crafting ingredient](replace-recipe-input.md)
- [Add a shaped recipe](add-shaped.md)
- [Add a shapeless recipe](add-shapeless.md)

### Data conversion

- [Format a UUID without hyphens](format-uuid.md)
- [Read number provider bounds](number-provider-json.md)

### Dynamic registries

- [Register a jukebox song](register-song.md)
- [Register a painting from JSON](painting-json.md)
- [Set the size of a painting](painting-size.md)

### Entities

- [Add an extra entity drop](extra-entity-drop.md)
- [Change a dropped item’s pickup delay](drop-delay.md)
- [Change damage before a hit](modify-damage-before-hit.md)
- [Combine movement speed modifiers](movement-speed.md)
- [Damage equipment in a specific slot](damage-equipment.md)
- [Filter an entity list by type](entity-type-filter.md)
- [Filter entities by distance](entity-distance.md)
- [Find a player in a level](find-entity.md)
- [Give a living entity a status effect](add-effect.md)
- [Read the location of an explosion](explosion-location.md)
- [Spawn an entity in a level](spawn-entity.md)

### Fluids

- [Compare fluid stacks](compare-fluids.md)
- [Create a lava stack](fluid-lava.md)
- [Create a water stack](fluid-water.md)

### Game rules

- [Read a game rule by name](read-game-rule.md)

### Ingredients

- [Convert a sized ingredient to JSON](sized-json.md)
- [Exclude an ingredient](ingredient-except.md)
- [Match an ingredient by its components](component-ingredient.md)
- [Match both ingredients](ingredient-and.md)
- [Match either ingredient](ingredient-or.md)
- [Set the required ingredient count](ingredient-count.md)

### Inspect recipes

- [Count recipes after loading](count-recipes.md)
- [Export recipes from any mod as JSON](export-mod-recipes.md)
- [List available recipe types](all-recipe-types.md)
- [List recipe types in use](list-recipe-types.md)
- [Print sample recipes](print-recipe-samples.md)

### Item stacks

- [Change the number of items in a stack](stack-count.md)
- [Combine item stack sets](item-stack-sets.md)
- [Compare stacks without comparing counts](ignore-count.md)

### Item tags

- [Remove one item from all tags](remove-item-tags.md)
- [Clear one item tag](clear-one-tag.md)
- [Add an item to a tag](add-item-tag.md)
- [Filter an item tag with a regular expression](filter-planks.md)

### NBT

- [Read NBT from a network buffer](read-buffer-nbt.md)

### NeoForge data maps

- [Change furnace burn time](stick-fuel.md)
- [Check an item’s composting chance](compost-map.md)
- [Choose a fuel map overload](fuel-map-overloads.md)
- [Make an item compostable](compost-sticks.md)
- [Remove a compostable item](remove-apple-compost.md)
- [Remove a furnace fuel](remove-coal-fuel.md)
- [Set a monster room mob weight](dungeon-weight.md)
- [Set a parrot imitation sound](parrot-sound.md)
- [Set a raid hero gift table](raid-gift.md)
- [Set a vibration frequency](vibration-level.md)
- [Set the next oxidation stage](oxidation-stage.md)
- [Set the villager type for a biome](villager-style.md)
- [Set the waxed form of a block](wax-block.md)

### Players

- [Detect when a player eats an apple](food-eaten.md)
- [Replace a matching chat message](decorate-chat.md)
- [Avoid duplicate chest notifications](chest-callback-order.md)
- [Cancel a chat message](cancel-chat-message.md)
- [Capture and restore a player inventory](capture-inventory.md)
- [Change hunger and saturation](player-food.md)
- [Change player experience](player-xp.md)
- [Check item pickup during a custom chest menu](chest-pickup.md)
- [Check notification defaults](notification-defaults.md)
- [Check player inventory slot limits](inventory-limits.md)
- [Check player stage changes](stage-callbacks.md)
- [Choose which hand to handle on the first click](first-click-hands.md)
- [Choose who receives a chat message](chat-message.md)
- [Count respawns after death](count-death-returns.md)
- [Count stick clicks once when both hands hold sticks](right-click-main-hand.md)
- [Extract items from an inventory](extract-items.md)
- [Find an online player by UUID](player-by-uuid.md)
- [Greet a player](player-logged-in.md)
- [Handle chest menu clicks](chest-clicks.md)
- [Look through water with a ray trace](trace-fluid.md)
- [Open an inventory menu](inventory-gui.md)
- [Prevent diamond pickup](prevent-pickup.md)
- [Read a player’s statistics](player-stats.md)
- [Read the stack during pickup](item-pickup-stack.md)
- [Return a dropped tool](prevent-drop.md)
- [Send data between server and client](send-data.md)
- [Show a message above the hotbar](status-message.md)
- [Spawn particles near a player](spawn-particles.md)
- [Stop pigs from eating carrots](prevent-feeding.md)

### Recipe components

- [Append to a recipe ingredient list](append-ingredient.md)
- [Check a bundle of recipe functions](resolve-bundle.md)
- [Check support for an output chance](item-output-chance.md)
- [Count the original crafting slots](recipe-original-grid.md)
- [Distinguish numbers from numeric strings](number-priority.md)
- [Inspect shaped recipe keys](recipe-schema-keys.md)
- [Match items from a populated creative tab](creative-ingredient-matching.md)
- [Name a recipe key’s functions](recipe-key-names.md)
- [Read a recipe character](character-recipe-value.md)
- [Write a fluid amount](fluid-amounts.md)

### Recipe lookup

- [Check a loaded recipe for an ingredient](loaded-recipe-match.md)
- [Inspect a loaded recipe](recipe-holder.md)

### Recipe modifiers

- [Check recipe stage support](recipe-stage.md)
- [Choose which recipes count as special](special-recipe-flags.md)
- [Consume a crafting container](consume-ingredient.md)
- [Damage a tool during crafting](damage-ingredient.md)
- [Keep a crafting ingredient](keep-ingredient.md)
- [Match no recipes](false-recipe-filter.md)
- [Remove a recipe after loading](remove-after-loading.md)
- [Return an ingredient after crafting](return-first-diamond.md)
- [Return another item after crafting](replace-ingredient.md)
- [Set the final crafting result](finish-crafting-result.md)
- [Set the result of a shaped recipe](recipe-result-key.md)

### Recipe viewers

- [Add information to an item entry](viewer-item-info.md)
- [Choose components for viewer subtypes](viewer-component-subtypes.md)
- [Hide a fluid entry](viewer-hide-fluid.md)

### Registries

- [Find blocks in a tag](registry-filter.md)
- [Look up a block by registry ID](registry-lookup.md)

### Scheduling

- [Convert milliseconds to game ticks](tick-duration.md)
- [Stop a repeating timer](repeat-callback.md)

### Text

- [Remove deprecated text wrappers](text-component-wrappers.md)

### Verification tools

- [Check whether a mod is loaded](check-mod.md)
- [Inspect an item stack in the log](print-object.md)
- [List KubeJS events and script folders](dump-events.md)
- [List the IDs in a registry](dump-registry.md)
- [Log several values on separate lines](log-values.md)
- [Stop an event listener](control-event-listeners.md)

### Workstations

- [Add a smithing recipe](add-smithing.md)
- [Add a stonecutting recipe](add-stonecutting.md)
- [Find the right recipe helper](recipe-helper-names.md)

### World effects

- [Spawn lightning at a block](lightning.md)
