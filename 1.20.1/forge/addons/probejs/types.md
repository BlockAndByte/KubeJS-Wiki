---
title: "Find generated KubeJS declarations"
topic_id: addon.probejs.types
kind: reference
addon_id: probejs
section: Addons
---

Requires [ProbeJS 7.0.0](https://modrinth.com/mod/probejs/version/oiljyqSe).

## What it does

Join a world and wait for the client, server and startup generation messages. In a fresh instance the export started automatically. Look in `.probe/server/probe-types`, `.probe/client/probe-types` and `.probe/startup/probe-types` under the game directory. Each contains global bindings, events and Java package types.

## Scripts outside src

The generated `jsconfig.json` in each script folder missed scripts at the top level. For server scripts, set `compilerOptions.allowJs` to `true`, `compilerOptions.rootDir` to `"."` and `include` to `["./**/*.js", "../../.probe/server/probe-types/**/*.d.ts"]`. Use `client` or `startup` in place of `server` for the other folders. Keep `skipLibCheck` enabled. TypeScript 5.9.3 found the scripts with these settings.

Declarations describe possible calls. For example, `ClientEvents.atlasSpriteRegistry` appeared in the export but did not fire in the game check.
