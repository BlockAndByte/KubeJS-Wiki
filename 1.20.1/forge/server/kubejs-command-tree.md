---
title: "Find the KubeJS commands"
topic_id: core.server.kubejs-command-tree
kind: reference
folders:
  - server_scripts
---

`/kjs` and `/kubejs` share the same command tree. The integrated server registered `custom_command`, `dump_internals`, `dump_registry`, `errors`, `export`, `generate_typings`, `hand`, `help`, `hotbar`, `inventory`, `list_tag`, `offhand`, `packmode`, `painter`, `persistent_data`, `reload` and `stages`. This inventory describes registration. Available options depend on permission and context.

The `reload` branch contained `client_scripts`, `config`, `lang`, `server_scripts`, `startup_scripts` and `textures`. The `errors` branch listed `client`, `server` and `startup`.

The command tree lacked `input_recipes`, `output_recipes` and `check_recipe_conflicts`.
