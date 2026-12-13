---
layout: wiki
title: "Addons"
section: Addons
directory: true
---

Use this section to check optional mods and find integration examples verified for the selected Minecraft, loader, and KubeJS versions.

## Check installed mods

- [Check whether a mod is loaded](check-whether-a-mod-is-loaded.md)
- [Register a Java addon binding](register-a-java-binding.md)

## Installed addons

- [EntityJS](entityjs.md)
- [FilesJS](filesjs.md)
- [KeyBindJS](keybindjs.md)
- [KubeCurios](kubecurios.md)
- [KubeJEI](kubejei.md)
- [KubeJS CSV](kubejs-csv.md)
- [LootJS](lootjs.md)

## Source repositories for core and dependencies

- [KubeJS](https://github.com/kube-mods/KubeJS) `26.1.2-8.0.8`
- [Rhino](https://github.com/kube-mods/Rhino) `2101.2.8-build.91`
- [Better Advanced Tooltips](https://github.com/latvian-dev/better-advanced-tooltips) `2601.1.0-build.11`
- [Curios API](https://github.com/TheIllusiveC4/Curios) `15.0.0+26.1.2`
- [GeckoLib](https://github.com/bernie-g/geckolib) `5.5.3`
- [Just Enough Items](https://github.com/mezz/JustEnoughItems) `29.54.0.123`
- [MezzConfig](https://github.com/mezz/MezzConfig) `0.7.1`

## Test environment

The headless suite loads Better Advanced Tooltips 2601.1.0-build.11 alongside KubeJS and Rhino. The mod-detection example verifies that its mod ID resolves at runtime. Feature-specific examples require their own tests.
