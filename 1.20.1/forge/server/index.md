---
title: "Server scripts"
topic_id: core.server.index
kind: directory
directory: true
---

Folder: `kubejs/server_scripts/`

## Articles

### Crafting

- [Add a shaped recipe](add-shaped.md)
- [Add a shapeless recipe](add-shapeless.md)
- [Change the crafted stack](modify-result.md)
- [Count matching recipes](count-recipes.md)
- [Find ingredients on the grid](find-grid-items.md)
- [Keep empty columns in a pattern](no-shrink.md)
- [Lock a shaped recipe to its original layout](pin-pattern.md)
- [Look up a recipe function by type](recipe-function.md)
- [Prevent a mirrored recipe](no-mirror.md)
- [Require a stage for a shaped recipe](stage-shaped.md)
- [Require a stage for a shapeless recipe](stage-shapeless.md)
- [Set the group of a shapeless recipe](set-group.md)

### Recipe serializers

- [Access a result by schema key](result-key.md)
- [Add a deserialized shaped recipe](add-deserialized-recipe.md)
- [Check a recipe component for empty values](component-empty-check.md)
- [Check a recipe function for createRecipe](recipe-type-exposure.md)
- [Check for a crafting result callback](read-result-callback.md)
- [Count ingredient actions on a loaded recipe](read-ingredient-actions.md)
- [Find the smithing trim function](smithing-trim-function.md)
- [Inspect a recipe's component map](recipe-values.md)
- [Mark a namespace's serializers as special](flag-special-mod.md)
- [Override special recipe flags](special-recipe-flags.md)
- [Read a loaded recipe stage](read-recipe-stage.md)
- [Read the schema of a recipe](recipe-schema.md)
- [Rebuild a recipe from its component values](rebuild-recipe.md)
- [Serialize an input fluid](read-input-fluid.md)
- [Serialize an input item](read-input-item.md)
- [Serialize an output fluid](read-output-fluid.md)
- [Serialize an output item](read-output-item.md)
- [Use vanilla crafting serializers in server-only mode](server-only-serializer.md)

### Taking results

- [Choose where to handle a crafted result](crafting-sides.md)
- [Choose where to handle a smelted result](smelting-sides.md)
- [Detect a collected furnace result](smelted.md)
- [Detect a crafted item](crafted.md)
- [Read inventory changes](inventory-changed.md)
- [Require a minimum stack size for the result](conditional-hoe-result.md)

### Finding recipes

- [Check a filter before removing recipes](custom-filter.md)
- [Check one recipe's ingredients and result](match-one.md)
- [Check whether a recipe changed](changed.md)
- [Check whether a recipe exists](contains-recipe.md)
- [Combine recipe filters](combine-filters.md)
- [Compare original and newly added recipes](recipe-tracking.md)
- [Find matching IDs](find-recipe-ids.md)
- [Find recipe objects](find-recipes.md)
- [Load a recipe from JSON](custom-json.md)
- [Merge recipe fields](merge.md)
- [Print available recipe types](available-types.md)
- [Print recipe types in use](used-types.md)
- [Print sample recipes](random-samples.md)
- [Read the original recipe result](original-result.md)
- [Remove a recipe inside a callback](remove-one.md)
- [Replace a recipe input](replace-input.md)
- [Replace a recipe output](replace-output.md)
- [Stream matching recipes](recipe-stream.md)
- [Tell whether a recipe was edited](recipe-change-state.md)
- [Visit each matching recipe](for-each-recipe.md)
- [Write a recipe stage marker](stage-marker.md)

### Cooking

- [Blast raw gold](add-blasting.md)
- [Cook cod on a campfire](add-campfire.md)
- [Smelt raw iron](add-smelting.md)
- [Smoke beef](add-smoking.md)

### Workstations

- [Cut stone slabs](add-stonecutting.md)
- [Upgrade a diamond hoe](add-smithing.md)

### Crafting remainders

- [Check ingredient actions on a client](sync-ingredient-actions.md)
- [Consume a container](consume-ingredient.md)
- [Damage a returned tool](damage-ingredient.md)
- [Keep an ingredient](keep-ingredient.md)
- [Register a custom ingredient action](custom-ingredient-action.md)
- [Replace a crafting remainder](replace-ingredient.md)

### Ingredients

- [Accept either ingredient](ingredient-helper-or.md)
- [Combine ingredient choices](ingredient-union.md)
- [Match items in a tag](ingredient-helper-tag.md)
- [Exclude an ingredient](ingredient-subtract.md)
- [Filter an ingredient by NBT](custom-nbt.md)
- [Filter stacks with a predicate](custom-ingredient.md)
- [Set an ingredient count](input-count-overload.md)
- [Require both ingredient conditions](ingredient-helper-and.md)
- [Require both ingredient tests](ingredient-intersection.md)
- [Set an output chance](output-chance-overload.md)
- [Set the ingredient count](ingredient-count.md)
- [Exclude birch from the log tag](ingredient-helper-subtract.md)

### Items

- [Change a creative tab icon in memory](tab-icon.md)
- [Change a creative tab title in memory](tab-title.md)
- [Find a creative tab by ID](find-tab.md)
- [Identify an item's builder](item-origin.md)
- [Look up an item by ID](item-registry-lookup.md)

### Blocks

- [Cancel block placement](cancel-block-place.md)
- [Check a custom block condition](block-custom-condition.md)
- [Check a queued block entity event](queued-block-event.md)
- [Choose where to detect a broken block](mining-sides.md)
- [Choose where to detect trampled farmland](farmland-sides.md)
- [Choose where to handle a detector signal](detector-sides.md)
- [Compare a block with an identifier](block-id-match.md)
- [Compare block positions](compare-blocks.md)
- [Detect block placement](detect-placement.md)
- [Detect the start of mining](left-click-block.md)
- [Detect trampled farmland](trample.md)
- [Filter a block by its axis](block-id-axis.md)
- [Find a block entity](block-entity.md)
- [Find a neighboring block](offset.md)
- [Keep farmland from turning to dirt](cancel-trampling.md)
- [Look up a direction by name](block-facing-map.md)
- [Look up block drops](block-drops.md)
- [Merge chest data](merge-block-data.md)
- [Prevent a block from breaking](cancel-block-break.md)
- [Prevent placement on a clicked block](cancel-block-click.md)
- [Read a block after breaking it](read-broken-block.md)
- [Read a block after it changes](refresh-block-view.md)
- [Read a sided inventory](read-inventory.md)
- [Read detector transitions](detector.md)
- [Read light levels](light.md)
- [Read local brightness](block-local-light.md)
- [Read the clicked block](right-click-block.md)
- [Refresh cached block state](clear-cache.md)
- [Stop a left-click from breaking stone](cancel-left-click.md)

### Item movement

- [Check a pickup attempt](can-pick-up.md)
- [Detect a completed pickup](item-picked-up.md)
- [Detect a dropped item](drop-item.md)
- [Track a dropped item through pickup](item-entity-identity.md)

### Using items

- [Detect a tool breaking](tool-broken.md)
- [Detect food consumption](food-eaten.md)
- [Detect the start of item use](use-item.md)
- [Identify an interaction target](interact-entity.md)
- [Prevent an animal from being fed](cancel-feeding.md)
- [Stop an item from being used](cancel-item-use.md)
- [Trigger a food event for a living entity](dispatch-food.md)

### Item stacks

- [Check an enchantment level](has-enchantment.md)
- [Check whether an item exists](item-exists.md)
- [Compare item stacks](compare-stacks.md)
- [Compare item stacks without matching count](stack-special-equals.md)
- [Copy a stack with a different count](with-count.md)
- [Create an item stack](create-stack.md)
- [Enchant a stack](enchant.md)
- [Ignore stack tags](ignore-nbt.md)
- [Match an exact stack tag](strong-nbt.md)
- [Match part of a stack tag](weak-nbt.md)
- [Merge stack NBT](with-nbt.md)
- [Name a stack](name-stack.md)
- [Read an item stack as JSON](stack-json.md)
- [Read mining speed](harvest-speed.md)
- [Remove all NBT from a stack](clear-tag.md)
- [Serialize a stack](to-item-string.md)
- [Set item lore](lore.md)

### Fluid stacks

- [Change a fluid quantity](fluid-amount.md)
- [Compare fluid quantities](compare-fluids.md)
- [Create a fluid stack](fluid-of.md)
- [Create a lava stack](lava.md)
- [Create a water stack](water.md)
- [Look up a fluid](fluid-check.md)
- [Look up fluid amount constants](fluid-amount-constants.md)
- [Set a fluid chance](fluid-chance.md)

### Equipment

- [Edit a mutable attribute map](attribute-map-edit.md)
- [Read an item attribute map](attribute-map-original.md)
- [Restore an item attribute map](attribute-map-restore.md)

### Container inventories

- [Access a chest as a vanilla container](chest-container.md)
- [Choose a chest menu row count](menu-row-range.md)
- [Choose where to listen for chest menus](chest-menu-sides.md)
- [Clear a chest inventory](clear-inventory.md)
- [Count items and occupied slots](count-items.md)
- [Find a slot](find-slot.md)
- [Handle a click in the player inventory](chest-player-click.md)
- [Match a block entity by type](tile-filter.md)
- [Open an inventory with a custom title](open-inventory-gui.md)
- [Read the player's personal crafting grid](player-grid.md)
- [Refresh an open chest menu](menu-reuse.md)
- [Restore a block inventory from saved data](inventory-attachment-read.md)
- [Simulate an inventory transfer](simulate-transfer.md)

### Registries

- [Check a block builder reference](block-builder-reference.md)
- [Check an item builder reference](item-builder-reference.md)
- [List block IDs in a tag](block-tag-ids.md)
- [Look up registered item variants](item-variants.md)

### Server lifecycle

- [Choose a script filename and folder depth](script-file-selection.md)
- [Count level ticks](level-tick.md)
- [Handle a custom command](custom-command.md)
- [Handle a level loading](level-load.md)
- [Load a script for a pack mode](header-pack-mode.md)
- [Read persistent data after a restart](persist-across-restarts.md)
- [Read typed game rules](rule-read.md)
- [Register a server command](command-registry.md)
- [Require installed mods](header-requires.md)
- [Set and restore a game rule](rule-write.md)
- [Set script loading priority](header-priority.md)
- [Skip a script file](header-ignore.md)

### Entities and explosions

- [Adjust firework settings before creating a rocket](rocket-fields.md)
- [Cancel an explosion](cancel-explosion.md)
- [Cancel incoming damage](cancel-damage.md)
- [Check a mob's scoreboard team](scoreboard-team.md)
- [Check entity categories](mob-categories.md)
- [Check explosion knockback timing](explosion-knockback.md)
- [Check spawn cancellation](check-spawn.md)
- [Choose firework explosion shapes](firework-shapes.md)
- [Choose where to listen for an explosion](explosion-sides.md)
- [Clear the entities affected by an explosion](explosion-clear-entities.md)
- [Control pickup delay](item-delay.md)
- [Create an explosion at a block](block-explosion.md)
- [Deal damage to an entity](damage-entity.md)
- [Disable age-based item despawning](item-unlimited.md)
- [Drop a stack from a block](pop-item.md)
- [Handle entity drops](handle-entity-drops.md)
- [Merge a name into entity NBT](merge-entity-nbt.md)
- [Prevent an explosion from breaking blocks](explosion-clear-blocks.md)
- [Set a firework rocket's lifetime](rocket-lifetime.md)
- [Set elapsed game time](set-world-time.md)
- [Set the lifetime of a dropped item](item-lifespan.md)
- [Spawn a firework](fireworks.md)
- [Spawn a pig above a hay bale](spawn-at-block.md)
- [Spawn lightning](lightning.md)

### Players

- [Add an advancement to a child list](advancement-child.md)
- [Apply an item cooldown](cooldown.md)
- [Capture a player inventory](capture-inventory.md)
- [Change a chat message before delivery](chat-edit.md)
- [Change a player's game mode](player-mode.md)
- [Change a stage through a player event](event-stage.md)
- [Change advancement progress](unlock-advancement.md)
- [Give experience levels](experience.md)
- [Check for an advancement display](advancement-display.md)
- [Choose between player and level ticks](tick-sides.md)
- [Choose notification colors](notification-colors.md)
- [Choose where to listen for a dropped item](diamond-pickup-sides.md)
- [Count menu slots](menu-opened.md)
- [Detect a closed menu](menu-closed.md)
- [Disconnect a player with a reason](disconnect-player.md)
- [Fill a range of menu slots](gui-slots.md)
- [Find an online player](player-lookup.md)
- [Find players near a block](nearby-players.md)
- [Grant a player a stage](add-stage.md)
- [Handle a chest button](chest-button.md)
- [Handle a chest closing](chest-closed.md)
- [Handle chest slot clicks](slot-click.md)
- [Listen for player ticks](player-tick.md)
- [Look up a server advancement](find-advancement.md)
- [Open a custom chest menu](open-chest-gui.md)
- [Read a chat message](player-chat.md)
- [Read a departing player](player-logout.md)
- [Read a joining player](player-login.md)
- [Read a received packet's channel](packet-channel.md)
- [Read a respawned player](respawn.md)
- [Read an advancement ID](read-advancement.md)
- [Read chat before delivery](decorate-chat.md)
- [Read the chest size](chest-opened.md)
- [Read the previous player after respawn](respawn-old.md)
- [Remove a stage without losing other tags](stages-and-tags.md)
- [Replace the text a player sees in chat](chat-bean-delivery.md)
- [Reply to a client message](receive-data.md)
- [Restore three hunger points](add-food.md)
- [Greet a player in chat](send-message.md)
- [Greet everyone online](notify-list.md)
- [Show a message above the hotbar](status-message.md)
- [Send data to every connected player](send-data-to-all.md)
- [Send data to one player](send-data-to-one.md)
- [Send particles from the server](send-particles.md)
- [Set a player's respawn point](player-spawn.md)
- [Set a temporary player ban](temporary-ban.md)
- [Set the item on the cursor](cursor-stack.md)
- [Stop a chat message from reaching the client](chat-cancel-delivery.md)
- [Stop fallback click handling](handle-click.md)
- [Stop later advancement listeners](cancel-advancement.md)
- [Stop later packet listeners](cancel-data.md)

### Scheduling

- [Repeat work in ticks](repeat.md)
- [Schedule work in ticks](delay.md)

### Entity movement

- [Change movement speed](modify-speed.md)
- [Count passengers](passengers.md)
- [Measure entity distance](distance.md)
- [Move an entity to a block](set-position.md)
- [Rotate an entity](set-rotation.md)
- [Set entity velocity](motion.md)
- [Set individual entity coordinates](entity-coordinates.md)
- [Teleport within a dimension](teleport.md)

### Living entities

- [Apply a temporary health modifier](modify-health.md)
- [Apply an effect](add-effect.md)
- [Change an attribute base value](base-attribute.md)
- [Change maximum health](health.md)
- [Check whether one mob sees another](mob-memory.md)
- [Choose where to listen for feeding](feeding-sides.md)
- [Clear effects](clear-effects.md)
- [Damage a held item](damage-held-item.md)
- [Damage equipped armor](damage-equipment.md)
- [Equip a living entity](equip.md)
- [Follow a cow on the client and server](cow-event-sides.md)
- [Identify a mob spawner](spawn-source.md)
- [Keep an entity alive after lethal damage](prevent-lethal-hit.md)
- [Read a mob profile](mob-profile.md)
- [Read the point hit by a ray](ray-hit-vector.md)
- [Stop an entity from joining the world](prevent-entity-join.md)

### Commands

- [Access built-in command suggestions](command-suggestions.md)
- [Add a stage with a command](command-stage-add.md)
- [Cancel a command](event-cancel.md)
- [Check a command range](command-ranges.md)
- [Check the command registration environment](command-context.md)
- [Choose a string argument](command-text.md)
- [Choose centered command coordinates](command-vectors.md)
- [Clear player stages with a command](command-stage-clear.md)
- [Exit a command handler](event-exit.md)
- [Export a saved number to a score](command-data-export.md)
- [Export event descriptions](command-dump-events.md)
- [Export packs as ZIP files](command-export-zips.md)
- [Export packs as folders](command-export-folders.md)
- [Find the KubeJS commands](kubejs-command-tree.md)
- [Identify an integrated command registry](command-selection.md)
- [Import a score into dimension data](command-data-import.md)
- [Merge persistent data with a command](command-data-merge.md)
- [Read a text component argument](command-component.md)
- [Read an NBT path in a command](command-nbt.md)
- [Read an item argument](command-item.md)
- [Read entity selectors](command-entities.md)
- [Read numeric command arguments](command-number.md)
- [Read time in a command](command-time.md)
- [Reload server scripts without reloading recipes](command-reload-server-scripts.md)
- [Remove a saved key with a command](command-data-remove.md)
- [Remove one stage with a command](command-stage-remove.md)
- [Replace a parsed command](reparse-command.md)
- [Resolve player arguments](command-player.md)
- [Send a Painter object with a command](command-painter.md)
- [Set dimension data independently](command-data-dimension.md)
- [Signal success from a command handler](event-success.md)
- [Stop later custom command listeners](cancel-custom-command.md)
- [Target saved data on one entity](command-entity-data.md)
- [Update saved data across dimensions](command-all-dimensions.md)

### Loot tables

- [Add a pool to a block loot table](block-loot-pool.md)
- [Add a pool to a chest table](modify-chest-loot.md)
- [Add bonus rolls for luck](loot-bonus-rolls.md)
- [Apply a loot function conditionally](conditional-loot.md)
- [Apply loot functions at different levels](stack-loot-functions.md)
- [Cancel all drops for an entity](cancel-entity-drops.md)
- [Check the entity in a loot context](loot-entity-type.md)
- [Choose one or all items from a loot tag](tag-loot.md)
- [Clear a loot table's pools](clear-loot-pools.md)
- [Copy a name to a loot drop](copy-loot-name.md)
- [Create a generic loot table](generate-a-loot-table.md)
- [Enchant a loot entry](enchant-loot.md)
- [Give a loot table a different ID](loot-custom-id.md)
- [Increase drop chance with Looting](looting-chance.md)
- [Keep a block's original loot table](loot-custom-target.md)
- [Limit the extra items from Looting](looting-count.md)
- [Make a block drop itself](loot-drop-self.md)
- [Name a loot stack](loot-name.md)
- [Name loot with an entity target](target-loot-name.md)
- [Read a loot table directory](loot-directories.md)
- [Read the looting level of a drop event](drop-context.md)
- [Replace a block's loot pools](modify-block-loot.md)
- [Replace an entity's drops](add-drop.md)
- [Replace an entity's loot pools](modify-mob-loot.md)
- [Require a player kill for a drop](killed-by-player.md)
- [Require an exact scoreboard value](loot-score.md)
- [Roll a chest table from a script](roll-chest.md)
- [Set loot entry weight and quality](loot-entry-weight.md)
- [Set the durability of loot](damage-loot.md)
- [Set the number of chest loot rolls](loot-rolls.md)
- [Smelt loot before it drops](smelt-loot.md)
- [Store a loot table on a chest item](chest-seed.md)

### Composting

- [Change composting chances](set-a-compostable-item.md)

### Item tags

- [Change item tag membership](add-item-tag-entries.md)
- [Check a queued tag change](tag-action-queue.md)
- [Clear an item tag](clear-item-tag.md)
- [Combine a pattern and a list in a tag filter](tag-regex-list.md)
- [Count changes to an item tag](tag-counters.md)
- [Read a tag during recipe loading](ingredient-tag-context.md)
- [Read nested item tag members](tag-members.md)
- [Recognize an early tag callback](tag-read-phases.md)
- [Remove a nested tag reference](tag-remove-reference.md)
- [Remove an item from a nested tag](nested-tag-removal.md)
- [Remove an item from all item tags](remove-item-tags.md)
- [Remove tag entries by namespace](tag-namespace-remove.md)

### Screen drawing

- [Send a notification with an item icon](toast-icon.md)
- [Send a two-line notification](toast-title.md)

### Text

- [Add hover text](text-hover.md)
- [Attach a click action](text-action.md)
- [Build a registry ID](registry-id.md)
- [Build a regular expression](regex.md)
- [Build a text click event](click-event.md)
- [Capitalize text](title-case.md)
- [Format NBT as text](pretty-nbt.md)
- [Look up a translated item name](translate-item.md)
- [Read a number with a fallback](parse-number.md)
- [Read older text component scripts](legacy-component.md)
- [Read the JSON of a component](component-json.md)
- [Toggle text styles](format-text.md)
- [Walk a nested text component](walk-text.md)

### Utilities

- [Check the loader and environment](platform.md)
- [Check whether a mod is loaded](mod-loaded.md)
- [Control debug output](console-debug.md)
- [Count values by key](counting-map.md)
- [Create a notification builder from text](notification-from-text.md)
- [Format a console message](console-format.md)
- [Group log messages](console-group.md)
- [List event names in a group](list-event-names.md)
- [Log multiple messages](console-log.md)
- [Look up a rotation axis by name](rotation-axis-name.md)
- [Read the installed mod version](get-version.md)
- [Read the six directions](direction-alias.md)
- [Read the system clock](system-time.md)
- [Read time constants in milliseconds](time-constants.md)
- [Repeat a random choice with a seed](seeded-choice.md)
- [Set a notification duration](notification-duration.md)
- [Store item counts in a map](item-count-map.md)

### JSON files

- [Copy a JSON object](copy-json.md)
- [Format a JSON object](format-json.md)
- [Read JSON from disk](read-json.md)
- [Remove a JSON file](json-null-write.md)
- [Write a JSON file](write-json.md)

### Math

- [Convert degrees and radians](convert-angles.md)
- [Create a vector](vector.md)
- [Find the shortest angular difference](angle-difference.md)
- [Interpolate between numbers](interpolate.md)
- [Round coordinates to a block position](block-coordinates.md)

### NBT

- [Build an NBT list](nbt-list.md)
- [Choose a numeric NBT type](nbt-numbers.md)
- [Choose an NBT array type](nbt-array.md)
- [Read a compressed NBT file](nbtio-read.md)
- [Remove an NBT file](nbt-null-write.md)
- [Save a compressed NBT file](nbtio-write.md)

### Game Stages

- [Detect a Game Stages grant](gamestages-stage-added.md)
- [Detect a Game Stages removal](gamestages-stage-removed.md)
