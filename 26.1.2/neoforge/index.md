---
title: KubeJS reference
topic_id: wiki.home
kind: directory
folders:
  - client_scripts
  - server_scripts
  - startup_scripts
directory: true
---

New to KubeJS? [Run your first script](get-started/first-script.md) or [find the right script folder](get-started/script-folders.md).

Choose a task or search for a method such as `event.shaped`. The version beside each example identifies the KubeJS build used for that check. A later check of one behavior only covers that behavior.

- [**Setup and scripting basics** *Folders · Reloading · Script errors*](tasks/get-started.md)
- [**Craft and change recipes** *Add recipes · Change recipes · Filter recipes*](tasks/craft-and-change-recipes.md)
- [**Create and modify items** *Item registration · Item stacks · Armor materials*](tasks/create-and-modify-items.md)
- [**Build blocks and fluids** *Block registration · Block types · Block modifications*](tasks/build-blocks-and-fluids.md)
- [**Manage players and inventories** *Player events · Player helpers · Player menus*](tasks/manage-players-and-inventories.md)
- [**Work with entities and worlds** *Entity events · Entity spawning · World effects*](tasks/work-with-entities-and-worlds.md)
- [**Organize data and tags** *Data generation · Data helpers · Data maps*](tasks/organize-data-and-tags.md)
- [**Run commands and automate tasks** *Commands · Network messages · Scheduling*](tasks/run-commands-and-automate-tasks.md)
- [**Customize the client** *Models and textures · Screens and tooltips · Sound and particles*](tasks/customize-the-client.md)
- [**Use addons** *Browse by mod · Find project links*](addons/index.md)
- [**Test and troubleshoot** *Verification tools · Mod information · Version checks*](tasks/test-and-troubleshoot.md)

## Learn KubeJS

[Set up your scripts](get-started/index.md) or [learn scripting basics](scripting/index.md). Follow one example at a time and check its result.

This wiki is a reference for verified KubeJS capabilities, with working examples and supporting information. Some pages walk through a task, and the wiki's scope is reference material. If you prefer to learn KubeJS step by step, the many KubeJS tutorials on YouTube are a good place to start.

## Find a task

### [Register an item](startup/items/item-registration/add-item.md)

Create an item in a startup script and learn when to restart the game.

### [Add a shaped recipe](server/recipes/add-recipes/add-shaped-recipe.md)

Build a diamond pickaxe and chestplate with a crafting grid and a symbol key.

### [Compare recipe modifiers](server/recipes/modifiers/recipe-modifier-guide.md)

Find the methods that work for each of the 21 vanilla recipe types.

## Script folders

- [Startup scripts](startup/index.md) · `kubejs/startup_scripts/` — Register items and blocks or change their properties.
- [Server scripts](server/index.md) · `kubejs/server_scripts/` — Change recipes, edit tags and handle gameplay events.
- [Client scripts](client/index.md) · `kubejs/client_scripts/` — Customize tooltips and run client-side code.

## More resources

- [Verification tools](verification/index.md) — Inspect a running instance or run headless tests.
- [Addons](addons/index.md) — Explore verified integrations and their source repositories.
