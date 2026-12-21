---
title: "MoreEventsJS"
topic_id: addon.moreeventsjs.overview
kind: addon
addon_id: moreeventsjs
section: Addons
---

MoreEventsJS 1.1.0 for Minecraft 1.20.1 Forge.

[CurseForge](https://www.curseforge.com/minecraft/mc-mods/moreeventsjs/files/7583222)

## Examples

- [Name a dropped apple](item.md)

## Filter entities, items and projectiles

Use a single callback for movement, ticks, riding, collisions, durability damage and projectile launches. These events supply no filter key.

Subscribe without a key and check `e.entity.type` inside the callback. The test matched `minecraft:pig` for movement, ticks, mounting and dismounting.

Check both `e.entity.type` and `e.collidedEntity.type`. Either entity can be the pig.

Check `e.itemStack.id` in `MEJSEvents.durabilityDamage`. Tested with a diamond hoe.

In `ProjectileEvents.shoot`, check `e.projectile.type`. Keep the projectile reference and check `isAlive()` in `ServerEvents.tick`. The test followed one rising snowball for six ticks and cleared the reference after removal.

## Issues

> MoreEventsJS 1.1.0 omits the projectile mixin from its active configuration. Neither form of `ProjectileEvents.tick` ran for a flying snowball.
