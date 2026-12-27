---
title: "Set default options for new players"
topic_id: core.get-started.default-options
kind: reference
checked_kubejs: 26.1.2-8.0.9
---

To start new players with auto-jump off, create `kubejs/config/defaultoptions.txt` in the instance. Put `autoJump:false` on a line by itself. Use the spelling and capitalization from the same version of Minecraft.

## When the setting applies

| Client state before launch | Auto-jump after launch |
| --- | --- |
| No `options.txt` in the game folder | Off |
| Existing `options.txt` with `autoJump:true` | On |

The client checks whether `options.txt` already exists. In the second launch the player's choice survived even though the pack still supplied `autoJump:false`. Use a fresh test instance to check your defaults without disturbing your own settings.
