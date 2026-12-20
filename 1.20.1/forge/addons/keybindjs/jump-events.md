---
title: "Handle the jump key in an open screen"
topic_id: addon.keybindjs.jump-events
kind: reference
addon_id: keybindjs
section: Addons
---

Requires [KeyBindJS 2.2.3](https://modrinth.com/mod/keybindjs/version/Qwt5yk9k).

## What it does

For the default jump key, use `key.jump` as the filter. With the inventory open, simulated Forge press, repeat and release events reached `firstKeyPressInGui`, `keyPressInGui` and `keyReleaseInGui`. With no screen open, they reached `firstKeyPress`, `keyPress` and `keyRelease`. Both filtered and unfiltered listeners received events.
