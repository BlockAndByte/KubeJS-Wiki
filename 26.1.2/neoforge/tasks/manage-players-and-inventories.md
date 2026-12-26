---
title: Manage players and inventories
topic_id: tasks.manage-players-and-inventories
kind: directory
directory: true
---

## Advancements

- [Check an advancement](../server/players/advancements/player-advancement.md)
- [Grant and revoke an advancement](../server/players/advancements/player-advancement-cycle.md)

## Attributes

- [Apply an attribute modifier](../server/players/attributes/player-attribute.md)
- [Attach an attribute by category](../startup/players/attributes/attribute-category.md)
- [Attach an attribute to monsters](../startup/players/attributes/attribute-monster.md)
- [Create a boolean attribute](../startup/players/attributes/attribute-boolean.md)
- [Enable attribute synchronization](../startup/players/attributes/attribute-sync.md)
- [Register a player attribute](../startup/players/attributes/register-a-player-attribute.md)
- [Set an attribute range](../startup/players/attributes/attribute-range.md)
- [Set base movement speed](../server/players/attributes/entity-speed-base.md)
- [Set negative attribute sentiment](../startup/players/attributes/attribute-negative.md)
- [Set neutral attribute sentiment](../startup/players/attributes/attribute-neutral.md)
- [Set positive attribute sentiment](../startup/players/attributes/attribute-positive.md)
- [Understand attributes](../startup/players/attributes/attribute-reference.md)

## Effects and potions

- [Add an effect attribute modifier](../startup/players/effects-and-potions/mob-effect-modifier.md)
- [Set potion effects](../startup/players/effects-and-potions/potion-basic.md)
- [Choose a neutral effect category](../startup/players/effects-and-potions/mob-effect-category.md)
- [Combine two potion effects](../startup/players/effects-and-potions/potion-multiple.md)
- [Register a beneficial effect](../startup/players/effects-and-potions/mob-effect-beneficial.md)
- [Register a harmful effect](../startup/players/effects-and-potions/mob-effect-harmful.md)
- [Register a mob effect](../startup/players/effects-and-potions/register-a-mob-effect.md)
- [Register a potion](../startup/players/effects-and-potions/register-a-potion.md)
- [Register an instant effect](../startup/players/effects-and-potions/mob-effect-instant.md)
- [Run an effect tick callback](../startup/players/effects-and-potions/mob-effect-tick.md)
- [Set an effect color](../startup/players/effects-and-potions/mob-effect-color.md)
- [Turn off instant application](../startup/players/effects-and-potions/mob-effect-toggle.md)

## Experience

- [Add experience levels](../server/players/experience/player-levels.md)
- [Add experience points](../server/players/experience/player-experience.md)
- [Change levels after adding points](../server/players/experience/player-xp-mix.md)
- [Read a player’s experience](../server/players/experience/player-xp.md)
- [Set an experience level](../server/players/experience/player-set-level.md)
- [Set experience points](../server/players/experience/player-set-points.md)

## Health and hunger

- [Add exhaustion](../server/players/health-and-hunger/player-exhaustion.md)
- [Add food and saturation](../server/players/health-and-hunger/player-meal.md)
- [Read a player’s food level](../server/players/health-and-hunger/player-food.md)
- [Restore a player’s health](../server/players/health-and-hunger/player-heal.md)

## Inventories

- [Capture and restore inventory contents](../server/players/inventories/player-snapshot.md)
- [Check both hands for an item](../server/players/inventories/player-held.md)
- [Check stored inventory snapshots](../server/players/inventories/server-snapshots.md)
- [Count items and occupied slots](../server/players/inventories/inventory-count.md)
- [Equip an item in each hand](../server/players/inventories/player-hands.md)
- [Find the container behind a barrel](../server/players/inventories/inventory-container.md)
- [Give a diamond hoe](../server/players/inventories/player-give.md)
- [Give an item in hand](../server/players/inventories/player-give-hand.md)
- [Inspect barrel slots](../server/players/inventories/inventory-check.md)
- [Inspect the inventory change listener](../server/players/inventories/player-listener.md)
- [Mark the inventory changed](../server/players/inventories/player-update.md)
- [Read and restore the cursor stack](../server/players/inventories/player-cursor.md)
- [Read player inventory sizes](../server/players/inventories/player-inventory.md)
- [Read the open inventory](../server/players/inventories/player-grid.md)
- [Select a hotbar slot](../server/players/inventories/player-slot.md)
- [Set entity equipment](../server/players/inventories/player-equipment.md)
- [Simulate inserting a stack](../server/players/inventories/inventory-insert.md)
- [Simulate removing an item](../server/players/inventories/inventory-extract.md)

## Notifications

- [Build a text notification](../server/players/notifications/text-notice-message.md)
- [Build a titled notification](../server/players/notifications/text-notice-title.md)
- [Check notification text shadow](../server/players/notifications/text-notice-shadow.md)
- [Check the default notification icon](../server/players/notifications/text-notice-icon.md)
- [Read optional notification colors](../server/players/notifications/text-notice-colors.md)
- [Read the default notification duration](../server/players/notifications/text-notice-duration.md)
- [Send a chat message](../server/players/notifications/player-tell.md)
- [Send a player notification](../server/players/notifications/player-toast.md)
- [Send a status message](../server/players/notifications/player-message.md)

## Player events

- [Change a chat component](../server/players/player-events/chat.md)
- [Decorate a chat component](../server/players/player-events/decorate-chat.md)
- [Inspect a player clone](../server/players/player-events/clone.md)
- [Inspect a player respawn](../server/players/player-events/respawn.md)
- [Log a player advancement](../server/players/player-events/advancement.md)
- [Log a player joining](../server/players/player-events/login.md)
- [Log a player leaving](../server/players/player-events/logout.md)
- [Read stage membership in stageAdded](../server/players/player-events/stage-added.md)
- [Read stage membership in stageRemoved](../server/players/player-events/stage-removed.md)
- [Run every 100 player ticks](../server/players/player-events/player-tick.md)
- [Track a chest closing](../server/players/player-events/chest-close.md)
- [Track a chest opening](../server/players/player-events/chest-open.md)
- [Track a feather entering a slot](../server/players/player-events/inventory-slot.md)
- [Track a menu closing](../server/players/player-events/inventory-close.md)
- [Track a menu opening](../server/players/player-events/inventory-open.md)

## Player helpers

- [Apply an item cooldown](../server/players/player-helpers/player-cooldown.md)
- [Apply held item wear](../server/players/player-helpers/player-wear-held.md)
- [Apply helmet wear](../server/players/player-helpers/player-wear-equip.md)
- [Boost gliding movement](../server/players/player-helpers/player-flight.md)
- [Check a grounded elytra boost](../server/players/player-helpers/player-glide.md)
- [Check line of sight](../server/players/player-helpers/player-sight.md)
- [Check player type](../server/players/player-helpers/player-type.md)
- [Check the local-player flag](../server/players/player-helpers/player-self.md)
- [Check the player spawn helper](../server/players/player-helpers/player-spawn-check.md)
- [Find a player by name in the current dimension](../server/players/player-helpers/lookup-normalized-name.md)
- [Look for nearby players](../server/players/player-helpers/world-players.md)
- [Read a player profile](../server/players/player-helpers/player-profile.md)
- [Read player movement speed](../server/players/player-helpers/player-speed-read.md)
- [Read player stages](../server/players/player-helpers/player-stage.md)
- [Search for a chicken in the player’s line of sight](../server/players/player-helpers/player-menu-ray.md)
- [Set a respawn location](../server/players/player-helpers/player-spawn.md)
- [Temporarily switch a Survival player to Creative](../server/players/player-helpers/player-mode.md)
- [Trace a player’s view](../server/players/player-helpers/player-ray.md)

## Player menus

- [Add a button to a menu](../server/players/player-menus/player-menu-button.md)
- [Change the row count of a chest menu](../server/players/player-menus/player-menu-change-rows.md)
- [Choose a chest menu slot by position](../server/players/player-menus/player-menu-lookup.md)
- [Close a server menu](../server/players/player-menus/player-menu-dismiss.md)
- [Configure chest menu slots](../server/players/player-menus/player-menu-slot.md)
- [Count inventory clicks in a chest menu](../server/players/player-menus/player-menu-inventory-clicks.md)
- [Handle a double click in a chest menu](../server/players/player-menus/player-menu-double-clicked.md)
- [Handle a hotbar swap in a chest menu](../server/players/player-menus/player-menu-swapped.md)
- [Handle a left click in a chest menu](../server/players/player-menus/player-menu-left-clicked.md)
- [Handle a middle click in a chest menu](../server/players/player-menus/player-menu-middle-clicked.md)
- [Handle a right click in a chest menu](../server/players/player-menus/player-menu-right-clicked.md)
- [Handle a shift-left click in a chest menu](../server/players/player-menus/player-menu-shift-left-clicked.md)
- [Handle a shift-right click in a chest menu](../server/players/player-menus/player-menu-shift-right-clicked.md)
- [Handle the drop key in a chest menu](../server/players/player-menus/player-menu-thrown.md)
- [Open a chest menu by right-clicking a block](../server/players/player-menus/player-chest.md)
- [Read the current menu](../server/players/player-menus/player-menu.md)
- [Read the position of a clicked menu slot](../server/players/player-menus/player-menu-click-position.md)
- [Refresh a chest menu or open a new page](../server/players/player-menus/player-menu-refresh.md)

## Player permissions

- [Check operator status](../server/players/player-permissions/player-operator.md)
- [Check permission levels](../server/players/player-permissions/player-permission.md)
- [Read a player's permission thresholds](../server/players/player-permissions/permission-thresholds.md)

## Player statistics

- [Read block and entity statistics](../server/players/player-statistics/stat-blocks.md)
- [Read item use statistics](../server/players/player-statistics/stat-items.md)
- [Read player activity totals](../server/players/player-statistics/stat-mobs.md)
- [Read player damage statistics](../server/players/player-statistics/stat-damage.md)
- [Read player movement statistics](../server/players/player-statistics/player-stats.md)
- [Read player time counters](../server/players/player-statistics/stat-timers.md)
- [Read the server statistics counter](../server/players/player-statistics/player-counter-read.md)
