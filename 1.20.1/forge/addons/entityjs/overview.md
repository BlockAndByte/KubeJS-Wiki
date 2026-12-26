---
title: "EntityJS"
topic_id: addon.entityjs.overview
kind: addon
addon_id: entityjs
section: Addons
---

EntityJS 0.7.6 for Minecraft 1.20.1 Forge.

[Modrinth](https://modrinth.com/mod/entityjs/version/Jvo8lbqP) · [Source](https://github.com/liopyu/EntityJS)

## EntityJS 0.7.7

In `EntityJSEvents.createAttributes`, adding `minecraft:generic.attack_damage` with base value 5 to `minecraft:cow` preserved its 10 maximum health and movement speed attribute. A pig used for comparison kept 10 maximum health. This check covers an existing vanilla type. The earlier examples below were recorded on 0.7.6.

## Examples

- [Register an animal](animal.md)
- [Set animal properties](animal-properties.md)
