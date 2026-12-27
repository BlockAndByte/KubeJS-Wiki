---
title: "Change the window title and icon"
topic_id: core.get-started.window-branding
kind: reference
---

Close Minecraft before editing `kubejs/config/client.json`. Set the title inside the existing JSON object to `"window_title": "Kube Audit 21"`. Preserve the other settings.

## Set a window icon

Save a square PNG as `kubejs/config/packicon.png`. The test used a 64 × 64 image with red, green, blue and alpha channels.

Restart Minecraft and check the title bar in windowed mode. On Windows the game window showed `Kube Audit 21`. Its large icon had the same blue center pixel as the supplied image. The launcher icon is a separate setting.
