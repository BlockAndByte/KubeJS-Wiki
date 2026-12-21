---
title: "Choose components for viewer subtypes"
topic_id: core.server.viewer-component-subtypes
kind: reference
folders:
  - server_scripts
---

Inside `RecipeViewerEvents.registerSubtypes`, use `event.useComponents(filter, components)` to supply component IDs for matching items or fluids. The first argument selects entries. The second is a list such as `['minecraft:custom_name']`.

## What it does

Both the item and fluid handlers recorded the custom name component. Calling `useComponents(filter)` without the list recorded an empty list.

For a custom interpreter, use a [client callback](../client/recipe-viewer-events.html) with JEI or REI. Both handlers explicitly rejected `register(filter, interpreter)` on the server.
