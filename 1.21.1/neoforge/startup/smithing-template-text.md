---
title: "Set smithing template prompts"
topic_id: core.startup.smithing-template-text
kind: reference
folders:
  - startup_scripts
---

`displayName('Audit Tool')` set the upgrade title in the tooltip. `appliesTo('Tools')` and `ingredients('Gem')` set the two descriptive lines. Use `appliesToSlotDescription('Put a tool here')` and `ingredientsSlotDescription('Put a gem here')` for distinct slot prompts.

## Issues

> On build 381, passing `Add ingot or crystal` or `Add Netherite Ingot` to `ingredientsSlotDescription` selected the corresponding base-slot description. Custom text such as `Put a gem here` returned the intended prompt.
