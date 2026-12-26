---
title: EntityJS
topic_id: addon.entityjs.overview
kind: addon
addon_id: entityjs
section: Addons
---

Register an entity type or change the behavior of an existing mob. Use the spawn guides to control where mobs appear.

## Dependencies

Use KubeJS with GeckoLib on Minecraft 26.1.2 NeoForge. The examples use EntityJS 26.1.2-2.4.6.

## EntityJS 2.4.8

In `EntityJSEvents.createAttributes`, adding `minecraft:attack_damage` with base value 5 to `minecraft:cow` preserved its 10 maximum health and movement speed attribute. A pig used for comparison kept 10 maximum health. This check covers an existing vanilla type. The earlier examples below were recorded on 2.4.6. See [goal replacement](replace-a-mobs-goals.md) and [projectile items](register-a-zombie-and-a-projectile.md) for the other changes.

## Guides

<span id="navigation"></span>[Browse all addons](../index.md)

- [Check a swimming route](entityjs-water-route.md)
- [Create ground navigation for a mob](entityjs-navigation.md)
- [Define data for individual cows](entityjs-data.md)
- <span id="edit-biome-spawn-entries"></span>[Edit biome spawn entries](edit-biome-spawn-entries.md)
- <span id="handle-removal-of-an-existing-entity"></span>[Handle removal of an existing entity](handle-removal-of-an-existing-entity.md)
- [Hide an Eye of Ender trail](entityjs-eye-trail.md)
- [Keep zombies on Peaceful](entityjs-peaceful.md)
- [Make husks burn in daylight](entityjs-daylight.md)
- <span id="modify-an-existing-entity-attribute"></span>[Modify an existing entity attribute](modify-an-existing-entity-attribute.md)
- [Prevent cows from sprinting](entityjs-sprint.md)
- <span id="what-it-does"></span>[Register a cow entity type](register-a-cow-entity-type.md)
- <span id="register-more-entity-types"></span>[Register a zombie and a projectile](register-a-zombie-and-a-projectile.md)
- <span id="render-and-animate-a-custom-living-entity"></span>[Render and animate a custom living entity](render-and-animate-a-custom-living-entity.md)
- <span id="replace-a-mobs-goals"></span>[Replace a mob's goals](replace-a-mobs-goals.md)
- <span id="replace-a-spawn-placement-predicate"></span>[Replace a spawn-placement predicate](replace-a-spawn-placement-predicate.md)
- [Set the scale of cows](entityjs-scale.md)
- [Tag a pig while it has a specific name](entityjs-beacon.md)
- [Update a mob’s synced value](entityjs-update-data.md)
