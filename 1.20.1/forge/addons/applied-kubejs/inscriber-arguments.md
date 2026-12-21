---
title: "Select an inscriber overload"
topic_id: addon.applied-kubejs.inscriber-arguments
kind: reference
addon_id: applied-kubejs
section: Addons
---

Requires [Applied KubeJS v1.0.0](https://modrinth.com/mod/applied-kubejs/version/zQj5KHOz).

## What it does

With no bottom ingredient, use `inscriberNoBottom` with the recipe event, mode, middle ingredient, top ingredient and result. A final recipe ID is optional. Both `AE2Recipes` and `AppliedKJSRecipes` queued a recipe. The check removed it before processing.

## Issues

> The five-argument `inscriber` call with the event and four strings was ambiguous in Rhino. Selecting `inscriber(dev.latvian.mods.kubejs.recipe.RecipesEventJS,java.lang.String,java.lang.Object,java.lang.Object,java.lang.Object)` explicitly also worked.
