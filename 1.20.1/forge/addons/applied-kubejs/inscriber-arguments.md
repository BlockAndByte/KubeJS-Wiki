---
title: "Create an inscriber recipe without a bottom ingredient"
topic_id: addon.applied-kubejs.inscriber-arguments
kind: reference
addon_id: applied-kubejs
section: Addons
---

Requires [Applied KubeJS v1.0.0](https://modrinth.com/mod/applied-kubejs/version/zQj5KHOz).

## What it does

With no bottom ingredient, use `inscriberNoBottom` with the recipe event, mode, middle ingredient, top ingredient and result. A final recipe ID is optional. Both `AE2Recipes` and `AppliedKJSRecipes` queued a recipe. The check removed it before processing.

## Issues

> Passing the event and four strings to `inscriber` was ambiguous. Use `inscriberNoBottom` for recipes without a bottom ingredient.
