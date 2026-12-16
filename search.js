const root = new URL(".", document.currentScript.src);

const search = document.querySelector("#search");
const results = document.querySelector("#results");
const sidebar = document.querySelector("#sidebar");
const folders = [
  ["get-started", "Get started with KubeJS"],
  ["scripting", "Scripting basics"],
  ["startup", "Startup scripts"],
  ["server", "Server scripts"],
  ["client", "Client scripts"],
  ["addons", "Addons"],
  ["verification", "Verification tools"],
];
// Keep Modifiers directly below Specialized recipes. Pages within each group sort by title.
const serverGroups = [
  ["Add recipes", new Set([
    "add-shaped-recipe", "add-shapeless-recipe", "add-smelting-recipe", "add-blasting-recipe",
    "add-smoking-recipe", "add-campfire-recipe", "add-stonecutting-recipe", "add-smithing-recipe",
    "add-a-smithing-trim", "add-custom-recipe", "use-an-item-tag-in-a-recipe",
  ])],
  ["Block events", new Set(["block-facing", "block-lookup", "block-state", "cancel-a-block-left-click", "cancel-block-drops", "change-drops", "detector-change", "detector-off", "detector-on", "farmland-trampled", "handle-block-entity-tick", "handle-main-hand-block-click", "log-breaking", "log-placement", "pick-block", "random-block-tick", "sand-start", "sand-stop"])],
  ["Block state properties", new Set(["guide-light-glass-skylight", "guide-light-glowstone-emission", "guide-light-stone-dampening", "guide-light-stone-solid"])],
  ["Change recipes", new Set([
    "remove-recipe", "remove-a-recipe-after-load", "replace-recipe-input", "replace-recipe-output",
  ])],
  ["Commands", new Set(["add-a-player-command", "add-a-public-command", "guide-collections-command-arguments", "guide-collections-command-commands", "guide-collections-command-literal", "guide-collections-command-single", "guide-collections-command-suggest", "guide-commands-block", "guide-commands-effects", "guide-commands-entity", "guide-commands-equipment", "guide-commands-errors", "guide-commands-exception", "guide-commands-id", "guide-commands-input", "guide-commands-lazy", "guide-commands-level", "guide-commands-node", "guide-commands-parse", "guide-commands-player", "guide-commands-remaining", "guide-commands-reset", "guide-commands-source", "guide-commands-undead", "observe-a-server-command", "register-a-command-with-an-argument"])],
  ["Console", new Set(["util-console-debug", "util-console-debug-output", "util-console-file", "util-console-line", "util-console-logger", "util-console-muted"])],
  ["Data components", new Set(["data-component-check-map", "data-component-check-patch", "data-component-empty-map", "data-component-empty-patch", "data-component-info", "data-component-map", "data-component-map-text", "data-component-patch", "data-component-patch-text", "data-component-predicate", "data-component-read-map", "data-component-read-patch", "data-component-read-type", "data-component-type", "data-component-visual", "data-component-wrap", "guide-parts-attribute", "guide-parts-bucket", "guide-parts-bundle", "guide-parts-cost", "guide-parts-default", "guide-parts-fire-before", "guide-parts-food", "guide-parts-map", "guide-parts-modifier", "guide-parts-modifiers", "guide-parts-name", "guide-parts-read", "guide-parts-resistance", "guide-parts-sound", "guide-parts-speed", "guide-parts-stack", "guide-parts-unbreakable"])],
  ["Data generation", new Set([
    "generate-a-loot-table", "generate-a-recipe-from-data", "generate-an-advancement",
    "register-a-configured-feature",
  ])],
  ["Data helpers", new Set(["data-compost", "data-item", "data-map", "data-types"])],
  ["Data maps", new Set([
    "set-a-biome-villager-type", "set-a-copper-oxidation-target", "set-a-copper-waxing-target",
    "set-a-parrot-imitation", "set-a-raid-hero-gift", "set-a-vibration-frequency",
    "set-dungeon-spawner-weight",
  ])],
  ["Dropped items", new Set(["entity-drop-countdown", "entity-drop-delay", "entity-drop-instant", "entity-drop-keep", "entity-drop-life", "entity-drop-never", "entity-drop-remaining"])],
  ["Edit tags", new Set(["add-block-tag-entries", "add-item-tag-entries", "guide-collections-clear-event", "guide-collections-clear-remove", "guide-collections-clear-replace", "guide-collections-clear-wrapper", "remove-item-tag-entry"])],
  ["Entity events", new Set(["change-incoming-entity-damage", "guide-mobevents-afterhurt-attacker", "guide-mobevents-afterhurt-damage", "guide-mobevents-afterhurt-entity", "guide-mobevents-afterhurt-source", "guide-mobevents-beforehurt-attacker", "guide-mobevents-beforehurt-damage", "guide-mobevents-beforehurt-entity", "guide-mobevents-beforehurt-source", "guide-mobevents-checkspawn-block", "guide-mobevents-checkspawn-entity", "guide-mobevents-checkspawn-level", "guide-mobevents-checkspawn-reason", "guide-mobevents-checkspawn-spawner", "guide-mobevents-checkspawn-worldgen", "guide-mobevents-death-attacker", "guide-mobevents-death-entity", "guide-mobevents-death-source", "guide-mobevents-drops-attacker", "guide-mobevents-drops-entity", "guide-mobevents-drops-list", "guide-mobevents-drops-recent", "guide-mobevents-drops-source", "handle-an-entity-death", "handle-an-entity-spawn", "handle-entity-damage", "handle-entity-drops", "spawn-check"])],
  ["Entity helpers", new Set(["entity-alias-add-vector", "entity-alias-body-yaw", "entity-alias-clear-fire", "entity-alias-distance-squared", "entity-alias-distance-to", "entity-alias-face", "entity-alias-forge", "entity-alias-glow", "entity-alias-pitch", "entity-alias-registry-type", "entity-alias-same-team", "entity-alias-snap", "entity-alias-source-actual", "entity-alias-source-direct", "entity-alias-uuid", "entity-alias-vector", "entity-alias-yaw", "entity-create", "entity-distance", "entity-effect-active", "entity-effect-amplifier", "entity-effect-applicable", "entity-effect-clear", "entity-effect-list", "entity-effect-map", "entity-effect-simple", "entity-effect-timed", "entity-effect-visible", "entity-gear", "entity-health-limit", "entity-motion", "entity-name", "entity-nbt", "entity-offhand-swing", "entity-persistent", "entity-position", "entity-rotate", "entity-script-type", "entity-speed-add", "entity-speed-base", "entity-speed-scale", "entity-speed-total", "entity-swing", "entity-team", "entity-teleport", "entity-teleport-level", "entity-types", "entity-undead"])],
  ["Entity lists", new Set(["guide-collections-group-append", "guide-collections-group-copy", "guide-collections-group-distant", "guide-collections-group-drop", "guide-collections-group-first", "guide-collections-group-include", "guide-collections-group-overlap", "guide-collections-group-players", "guide-collections-group-type"])],
  ["Filter recipes", new Set(["exclude-recipe-matches", "filter-recipe-ids-by-pattern", "filter-recipes-by-input", "filter-recipes-by-output", "filter-recipes-by-type", "guide-matches-input", "guide-matches-result", "match-any-recipe-filter"])],
  ["Find recipes and helpers", new Set([
    "contains-recipe", "count-recipes", "find-recipe-ids", "find-recipes", "for-each-recipe",
    "look-up-recipe-helper", "use-namespaced-recipe-helper",
  ])],
  ["Fluid stacks", new Set(["fluid-amounts", "fluid-copy", "fluid-data", "fluid-filter", "fluid-format-decode", "fluid-format-missing", "fluid-format-read", "fluid-format-short", "fluid-format-sized", "fluid-format-string", "fluid-format-water-test", "fluid-holder", "fluid-registry", "fluid-sized", "fluid-test", "fluid-types"])],
  ["Food and drink", new Set(["entity-consume-apple", "entity-consume-beetroot-soup", "entity-consume-boost", "entity-consume-bottle", "entity-consume-clean", "entity-consume-default", "entity-consume-dried-kelp", "entity-consume-duration", "entity-consume-empty", "entity-consume-fast", "entity-consume-golden-apple", "entity-consume-goldfull", "entity-consume-honey", "entity-consume-honey-bottle", "entity-consume-honey-stack", "entity-consume-keep", "entity-consume-milk-bucket", "entity-consume-mushroom-stew", "entity-consume-nonfood", "entity-consume-nutrition", "entity-consume-ordinary", "entity-consume-plainfull", "entity-consume-rabbit-stew", "entity-consume-saturation", "entity-consume-sick", "entity-consume-stack", "entity-consume-suspicious-stew"])],
  ["Food builders", new Set(["food-read-apple", "food-read-bowl", "food-read-fast", "food-read-seconds", "food-traits-amplifier", "food-traits-chorus", "food-traits-count", "food-traits-duration", "food-traits-empty", "food-traits-gold", "food-traits-honey", "food-traits-kelp", "food-traits-milk", "food-traits-potato", "food-traits-probability", "food-traits-remaining", "food-traits-remove", "food-traits-reset", "food-traits-speed", "food-traits-stew"])],
  ["Fuel and composting", new Set([
    "remove-a-compostable-item", "remove-a-furnace-fuel", "set-a-compostable-item", "set-a-furnace-fuel",
  ])],
  ["Identifiers", new Set(["util-id-default", "util-id-default-flag", "util-id-key", "util-id-kjs", "util-id-kube", "util-id-mc", "util-id-namespace", "util-id-path", "util-id-reader", "util-id-reduce", "util-id-resource", "util-id-short", "util-id-url", "util-id-valid"])],
  ["Ingredients", new Set(["ingredient-and", "ingredient-count", "ingredient-data", "ingredient-except", "ingredient-format-except", "ingredient-format-except-custom", "ingredient-format-intersect", "ingredient-format-intersect-custom", "ingredient-format-lava-flat", "ingredient-format-lava-nested", "ingredient-format-simple", "ingredient-format-simple-custom", "ingredient-format-tag", "ingredient-format-tag-custom", "ingredient-format-union", "ingredient-format-union-custom", "ingredient-format-water-flat", "ingredient-format-water-nested", "ingredient-instance-first", "ingredient-instance-tag", "ingredient-json", "ingredient-json-string", "ingredient-key", "ingredient-like", "ingredient-or", "ingredient-parse", "ingredient-read", "ingredient-sized-tag", "ingredient-stacks", "ingredient-strict", "ingredient-sugar"])],
  ["Inventories", new Set(["inventory-check", "inventory-container", "inventory-count", "inventory-extract", "inventory-insert", "inventory-local-clear-all", "inventory-local-clear-match", "inventory-local-contents", "inventory-local-count-all", "inventory-local-count-items", "inventory-local-dimensions", "inventory-local-find-first", "inventory-local-find-match", "inventory-local-find-missing", "inventory-local-insert-any", "inventory-local-limit", "inventory-local-mutable", "inventory-local-occupied", "inventory-local-occupied-match", "inventory-local-simulate-extract", "inventory-local-simulate-insert", "inventory-local-validate"])],
  ["Item events", new Set([
    "eat-apple", "first-left", "first-right",
    "cancel-an-item-toss", "deny-an-item-pickup", "handle-a-crafted-item", "handle-a-destroyed-item",
    "handle-a-smelted-item", "handle-an-item-entity-interaction", "handle-an-item-pickup",
    "handle-an-item-right-click",
  ])],
  ["Item stacks", new Set(["stack-ability", "stack-amount", "stack-arrays", "stack-base-color", "stack-block", "stack-components", "stack-copy", "stack-count", "stack-custom-data", "stack-custom-name", "stack-damage", "stack-dye", "stack-dye-tooltip", "stack-enchant", "stack-entity-data", "stack-exists", "stack-find", "stack-find-string", "stack-first", "stack-glint", "stack-head", "stack-head-base64", "stack-head-hash", "stack-head-url", "stack-hide-additional", "stack-hide-tooltip", "stack-identity", "stack-ingredient", "stack-item-json", "stack-item-parser", "stack-item-reader", "stack-like", "stack-lock", "stack-lookup", "stack-loot-seed", "stack-loot-table", "stack-lore", "stack-model-boolean", "stack-model-color", "stack-model-float", "stack-model-string", "stack-name", "stack-potion", "stack-rarity", "stack-rocket", "stack-set-component", "stack-set-lore", "stack-sized", "stack-speed", "stack-state", "stack-styled-lore", "stack-types"])],
  ["JSON helpers", new Set(["json-build", "json-copy", "json-hash", "json-number", "json-parse"])],
  ["Level and server events", new Set(["after-explosion", "before-explosion", "guide-access-level-count", "guide-access-level-dimension", "guide-access-level-level", "guide-access-level-registries", "guide-access-level-server", "on-level-load", "on-level-save", "on-level-tick", "on-level-unload", "on-server-unload", "receive-player-data"])],
  ["Level helpers", new Set(["level-barrel", "level-create-reason", "level-drop-at", "level-flash", "level-flash-player", "level-force-particles", "level-game-counter", "level-nearby", "level-particles", "level-players", "level-rocket", "level-runtime-side", "level-spawn", "level-time-check"])],
  ["Math and positions", new Set(["math-angle", "math-block", "math-blockbox", "math-box", "math-direction-index", "math-direction-pitch", "math-direction-steps", "math-direction-yaw", "math-lerp", "math-limit", "math-matrix", "math-turn", "math-vectors"])],
  ["NBT", new Set(["guide-quotes-id", "nbt-compound", "nbt-convert", "nbt-decimals", "nbt-integers", "nbt-list"])],
  ["NeoForge events", new Set(["listen-to-a-neoforge-event"])],
  ["Notifications", new Set(["text-notice-colors", "text-notice-duration", "text-notice-icon", "text-notice-message", "text-notice-shadow", "text-notice-title"])],
  ["Platform", new Set(["util-client", "util-data-generation", "util-development", "util-game-version", "util-kube-version", "util-loader", "util-mod-check", "util-mod-id", "util-mod-info", "util-mod-list", "util-mod-name", "util-mod-version", "util-pack-mode", "util-platform", "util-thread", "util-version-number", "util-version-string"])],
  ["Player events", new Set([
    "logout", "stage-added", "stage-removed",
    "advancement", "inventory-open", "inventory-close", "chest-open", "chest-close", "login", "clone", "respawn", "inventory-slot", "player-tick", "decorate-chat", "chat",
  ])],
  ["Player helpers", new Set(["player-advancement", "player-advancement-cycle", "player-attribute", "player-chest", "player-cmd", "player-cmd-silent", "player-cooldown", "player-counter-read", "player-cursor", "player-equipment", "player-exhaustion", "player-experience", "player-flight", "player-food", "player-give", "player-give-hand", "player-glide", "player-grid", "player-hands", "player-heal", "player-held", "player-inventory", "player-level", "player-levels", "player-listener", "player-meal", "player-menu", "player-message", "player-mode", "player-operator", "player-permission", "player-profile", "player-ray", "player-self", "player-set-level", "player-set-points", "player-sight", "player-slot", "player-snapshot", "player-spawn", "player-spawn-check", "player-speed-read", "player-stage", "player-stat-add", "player-stats", "player-tell", "player-toast", "player-toast-data", "player-type", "player-update", "player-wear-equip", "player-wear-held", "player-xp", "player-xp-mix"])],
  ["Player menus", new Set(["player-menu-button", "player-menu-dismiss", "player-menu-double-clicked", "player-menu-inventory", "player-menu-left-clicked", "player-menu-lookup", "player-menu-middle-clicked", "player-menu-ray", "player-menu-right-clicked", "player-menu-rows", "player-menu-shift-left-clicked", "player-menu-shift-right-clicked", "player-menu-size", "player-menu-slot", "player-menu-slots", "player-menu-swapped", "player-menu-thrown"])],
  ["Player statistics", new Set(["stat-blocks", "stat-damage", "stat-items", "stat-jump", "stat-mobs", "stat-timers"])],
  ["Recipe components", new Set(["recipe-part-allow-empty", "recipe-part-codec", "recipe-part-conditional", "recipe-part-conditional-flag", "recipe-part-double", "recipe-part-either-list", "recipe-part-empty", "recipe-part-float", "recipe-part-ignored", "recipe-part-int", "recipe-part-list", "recipe-part-list-type", "recipe-part-long", "recipe-part-map", "recipe-part-pattern", "recipe-part-self", "recipe-part-single", "recipe-part-type", "recipe-part-union"])],
  ["Recipe helpers", new Set(["guide-matches-group", "guide-matches-input-sand", "guide-matches-inputs", "guide-matches-key", "guide-matches-ops", "guide-matches-outputs", "guide-matches-record", "guide-matches-schema", "guide-matches-time", "guide-matches-type", "recipe-changed", "recipe-constructor-fields", "recipe-ensure-id", "recipe-function", "recipe-functions", "recipe-get-group", "recipe-input-index", "recipe-inputs", "recipe-keys", "recipe-names", "recipe-namespace", "recipe-optional-fields", "recipe-original", "recipe-original-glass", "recipe-original-ingredients", "recipe-original-json", "recipe-original-result", "recipe-output-names", "recipe-outputs", "recipe-path", "recipe-primary", "recipe-roles", "recipe-serializer", "recipe-stream", "recipe-summary", "recipe-type-key"])],
  ["Recipe registration", new Set([
    "override-a-special-recipe-flag", "register-a-recipe-mapping", "register-a-recipe-schema",
  ])],
  ["Recipe schemas", new Set(["recipe-schema-constructors", "recipe-schema-generated", "recipe-schema-inputs", "recipe-schema-key", "recipe-schema-optional", "recipe-schema-outputs", "recipe-schema-processors", "recipe-schema-required", "recipe-schema-visibility", "recipe-shape-build-id", "recipe-shape-constructor", "recipe-shape-functions", "recipe-shape-included", "recipe-shape-key-excluded", "recipe-shape-key-role", "recipe-shape-key-write", "recipe-shape-op", "recipe-shape-override", "recipe-shape-two", "recipe-shape-type", "recipe-shape-unique", "recipe-shape-unique-id", "recipe-shape-unique-ids"])],
  ["Recipe viewer", new Set([
    "add-viewer-entry", "remove-viewer-entry", "remove-viewer-entry-completely", "group-viewer-entries", "viewer-information", "viewer-subtypes", "remove-viewer-category", "remove-viewer-recipes",
  ])],
  ["Registries", new Set(["guide-access-access", "guide-access-blocks", "guide-access-cache", "guide-access-context", "guide-access-damage", "guide-access-items", "guide-access-list", "guide-access-lookup", "guide-access-planks", "guide-access-registry", "guide-access-wrapper", "reg-access", "reg-entry", "reg-holders", "reg-key", "reg-painting-asset", "reg-painting-author", "reg-painting-size", "reg-painting-title", "reg-random", "reg-sample", "reg-size", "reg-song-description", "reg-song-duration", "reg-song-signal", "reg-song-sound", "reg-tag", "reg-values"])],
  ["Scheduling", new Set([
    "run-code-on-a-tick-interval", "schedule-a-repeating-server-callback", "schedule-a-server-callback",
  ])],
  ["Server helpers", new Set(["server-advancement-children", "server-advancement-description", "server-advancement-display", "server-advancement-icon", "server-advancement-parent", "server-advancement-text", "server-advancement-title", "server-dedicated", "server-entities", "server-entity", "server-level", "server-players", "server-snapshots", "server-task-again", "server-task-cancel", "server-task-cancel-id", "server-task-delay", "server-task-repeat-ticks", "server-task-repeat-time", "server-task-ticks", "server-task-time"])],
  ["Specialized recipes", new Set([
    "recipe-black-banner-duplicate",
    "recipe-black-bundle",
    "recipe-book-cloning",
    "recipe-decorated-pot",
    "recipe-firework-rocket",
    "recipe-firework-star",
    "recipe-firework-star-fade",
    "recipe-leather-boots-dyed",
    "recipe-map-extending",
    "recipe-repair-item",
    "recipe-shield-decoration",
    "recipe-tipped-arrow",
  ])],
  ["Modifiers", new Set([
    "recipe-modifier-guide", "disable-recipe-mirroring", "hide-recipe-notifications",
    "set-a-recipe-id", "group-recipes", "set-a-recipe-category", "change-recipe-ingredients",
    "set-cooking-experience",
    "set-cooking-time", "return-an-item-from-crafting", "keep-a-crafting-ingredient",
    "consume-a-crafting-ingredient", "damage-a-crafting-ingredient",
    "modify-a-crafting-result", "customize-a-crafting-remainder", "set-a-recipe-field", "merge-recipe-json",
  ])],
  ["Strings", new Set(["guide-patterns-flag-i", "guide-patterns-mask-im", "guide-patterns-match", "guide-patterns-parse-simple", "guide-patterns-roundtrip", "guide-patterns-unfinished-pattern", "string-case", "string-check", "string-event", "string-number"])],
  ["Tag helpers", new Set(["guide-collections-holder-block-keys", "guide-collections-holder-block-positive", "guide-collections-holder-fluid-keys", "guide-collections-holder-fluid-positive", "guide-collections-holder-item-keys", "guide-collections-holder-item-positive", "guide-collections-tag-count", "guide-collections-tag-event", "guide-collections-tag-id", "guide-collections-tag-stick", "tag-key-biome", "tag-key-block", "tag-key-entitytype", "tag-key-fluid", "tag-key-item", "tag-stream-byblock", "tag-stream-byblockstate", "tag-stream-byentity", "tag-stream-byentitytype", "tag-stream-byfluid", "tag-stream-byitem", "tag-stream-byitemstack"])],
  ["Text components", new Set(["text-bold", "text-clear-color", "text-click-copy", "text-click-file", "text-click-link", "text-click-page", "text-click-run", "text-click-suggest", "text-color", "text-color-map", "text-colors", "text-font", "text-format-firework", "text-format-get-argb", "text-format-get-rgb", "text-hover", "text-icons-actions", "text-icons-arithmetic", "text-icons-boolean", "text-icons-components", "text-icons-space", "text-icons-status", "text-icons-types", "text-insertion", "text-italic", "text-iterate", "text-join", "text-literal", "text-lore", "text-obfuscated", "text-rgba", "text-special", "text-strikethrough", "text-structure", "text-tag", "text-translatable", "text-translate", "text-underlined", "text-warn"])],
  ["Time and durations", new Set(["guide-clock-add", "guide-clock-add-unit", "guide-clock-between", "guide-clock-count", "guide-clock-format-short", "guide-clock-integer", "guide-clock-millis", "guide-clock-parse-1m-5s", "guide-clock-precision", "guide-clock-single", "guide-clock-subtract", "guide-clock-temporal", "guide-clock-units", "guide-clock-wrap", "guide-clock-zero"])],
  ["Tool materials", new Set(["util-material-drops", "util-material-durability", "util-material-enchantability", "util-material-repair", "util-material-set-drops", "util-material-set-durability", "util-material-set-enchantability", "util-material-set-repair", "util-material-set-speed", "util-material-speed", "util-tier-drops", "util-tier-durability", "util-tier-enchantability", "util-tier-repair", "util-tier-set-drops", "util-tier-set-durability", "util-tier-set-enchantability", "util-tier-set-repair", "util-tier-set-speed", "util-tier-speed"])],
  ["Utilities", new Set(["util-async", "util-count", "util-expire", "util-finish", "util-lazy", "util-list", "util-random", "util-regex", "util-registry", "util-reset", "util-stat", "util-tab", "util-time", "util-uuid"])],
  ["World blocks", new Set(["world-barrel", "world-center", "world-create", "world-dimension", "world-drops", "world-entity-data", "world-filter", "world-light", "world-neighbors", "world-offset", "world-players", "world-replace", "world-slots", "world-state", "world-states"])],
];
const startupGroups = [
  ["Attributes", /^(attribute-|register-a-player-attribute$)/],
  ["Block entities", /^(add-a-block-entity-|register-block-entity$)/],
  ["Block entity callbacks", /^block-hook-storage-data-/],
  ["Block entity storage", /^block-hook-(energy|storage|tank)-(?!data-)/],
  ["Block interactions", /^block-hook-(?!(energy|storage|tank)-)/],
  ["Block modifications", /^block-modify-/],
  ["Block registration", /^block-(?!renderer-event$|crop-(?!sound$)|type-|hook-|modify-)|^register-a-light-emitting-block$/],
  ["Block types", /^block-type-/],
  ["Crops", /^block-crop-(?!sound$)/],
  ["Effects and potions", /^(mob-effect-|potion-|register-a-(mob-effect|potion)$)/],
  ["Fluid registration", /^fluid-/],
  ["Item modifications", /^item-modify-/],
  ["Item registration", /^(item-(?!modify-)|add-item$|tool-|register-a-tool-tier$)/],
  ["Smithing templates", /^template-/],
  ["Villagers and job sites", /^(villager-profession-|point-of-interest-type-)/],
].map(([label, pattern]) => [label, { has: slug => pattern.test(slug) }]);

const formerSections = {
  "script-types": "index.html",
  "startup-registry": "startup/add-item.html",
  shapeless: "server/add-shapeless-recipe.html",
  shaped: "server/add-shaped-recipe.html",
  "block-entity": "server/handle-block-entity-tick.html",
  "web-api": "verification/index.html",
  gametest: "verification/gametest.html",
};
const current = location.pathname.slice(root.pathname.length) || "index.html";
const currentPage = current.endsWith("/") ? current + "index.html" : current;
const formerPage = formerSections[location.hash.slice(1)];
if (currentPage === "index.html" && formerPage) {
  location.replace(new URL(formerPage, root));
}

let pages = [];
let searchUnavailable = false;

function pageLink(path, title) {
  const link = document.createElement("a");
  link.href = new URL(path, root);
  link.textContent = title;
  if (path === currentPage) link.setAttribute("aria-current", "page");
  return link;
}

function disclosure(key, title, open, openStates) {
  const details = document.createElement("details");
  details.dataset.menu = key;
  details.open = openStates.get(key) ?? open;

  const summary = document.createElement("summary");
  summary.setAttribute("role", "group");
  summary.tabIndex = -1;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "nav-toggle";
  const label = typeof title === "string" ? title : title.textContent;
  const update = () => {
    toggle.setAttribute("aria-expanded", String(details.open));
    toggle.setAttribute("aria-label", (details.open ? "Collapse " : "Expand ") + label);
  };
  toggle.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    details.open = !details.open;
    update();
  });
  details.addEventListener("toggle", update);
  summary.append(toggle, title);
  update();

  const children = document.createElement("div");
  children.className = "nav-children";
  details.append(summary, children);
  return { details, children };
}

const alphabetical = new Intl.Collator("en", { sensitivity: "base", numeric: true });

function renderSidebar() {
  const openStates = new Map([...sidebar.querySelectorAll("details")].map((menu) => [
    menu.dataset.menu, menu.open,
  ]));
  sidebar.replaceChildren();

  for (const [folder, title] of folders) {
    const active = currentPage.startsWith(folder + "/");
    const expanded = active;
    const sectionLink = pageLink(folder + "/index.html", title);
    const menu = disclosure(folder, sectionLink, expanded, openStates);
    if (active) menu.details.classList.add("current-folder");

    const entries = pages.filter((page) => page.folder === folder && !page.path.endsWith("/index.html"))
      .sort((a, b) => alphabetical.compare(a.title, b.title));
    const grouped = new Set();
    if (folder === "server" || folder === "startup") {
      const groups = folder === "server" ? serverGroups : startupGroups;
      for (const [label, slugs] of groups) {
        const members = entries.filter(({ path }) => slugs.has(path.split("/").at(-1).replace(/\.html$/, "")));
        if (!members.length) continue;
        const group = disclosure(folder + "/" + label, label, members.some(({ path }) => path === currentPage), openStates);
        for (const page of members) {
          group.children.append(pageLink(page.path, page.title));
          grouped.add(page.path);
        }
        menu.children.append(group.details);
      }
    }

    for (const { path, title: pageTitle } of entries) {
      if (!grouped.has(path)) menu.children.append(pageLink(path, pageTitle));
    }
    sidebar.append(menu.details);
  }
}

function renderResults() {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  results.hidden = terms.length === 0;
  if (results.hidden) return;
  if (!pages.length) {
    results.textContent = searchUnavailable ? "Search is unavailable." : "Loading searchâ€¦";
    return;
  }
  const matches = pages.filter(({ title, text }) => {
    const contents = (title + " " + text).toLowerCase();
    return terms.every((term) => contents.includes(term));
  });
  if (!matches.length) results.textContent = "No matching pages.";
  for (const { path, title } of matches) results.append(pageLink(path, title));
}

function renderPageDetails() {
  const panel = document.querySelector("#page-details");
  if (!panel) return;

  const heading = document.createElement("h2");
  heading.textContent = "On this page";
  if (document.querySelector("article h2")) panel.append(heading);
  for (const title of document.querySelectorAll("main h2")) {
    const label = title.textContent.trim();
    title.id ||= label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const link = document.createElement("a");
    link.href = "#" + title.id;
    link.textContent = label;
    panel.append(link);
  }

  const source = document.createElement("a");
  source.className = "page-source";
  source.href = new URL(currentPage.replace(/\.html$/, ".md"), "https://github.com/BlockAndByte/KubeJS-Wiki/blob/main/");
  source.textContent = "View on GitHub";
  panel.append(source);
  panel.hidden = false;
  const outlineLinks = [...panel.querySelectorAll('a[href^="#"]')];
  if (outlineLinks.length > 1) {
    const outline = document.createElement("details");
    outline.className = "mobile-page-outline";
    const summary = document.createElement("summary");
    summary.textContent = "On this page";
    const links = document.createElement("div");
    for (const link of outlineLinks) links.append(link.cloneNode(true));
    outline.append(summary, links);
    const anchor = document.querySelector(".article-context") || document.querySelector("article h1");
    anchor.after(outline);
  }
}

renderSidebar();
search.addEventListener("input", renderResults);
document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  results.querySelector("a")?.focus();
});
fetch(new URL("search-index.json" + new URL(document.currentScript.src).search, root))
  .then((response) => {
    if (!response.ok) throw new Error("Search index unavailable");
    return response.json();
  })
  .then((entries) => {
    pages = entries;
    renderSidebar();
    renderResults();
  })
  .catch(() => {
    searchUnavailable = true;
    renderResults();
  });

const nav = document.querySelector("#rail");
const menu = document.querySelector("#menu");
const mobile = matchMedia("(max-width: 850px)");
function setMenu(open) {
  nav.hidden = !open;
  menu.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("nav-closed", !open);
}
setMenu(!mobile.matches);
mobile.addEventListener("change", () => setMenu(!mobile.matches));
menu.addEventListener("click", () => setMenu(nav.hidden));
document.querySelector("#theme").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("wiki-theme", theme); } catch {}
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    results.hidden = true;
    if (mobile.matches) setMenu(false);
    search.blur();
  }
  if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.matches("input, textarea")) {
    e.preventDefault();
    search.focus();
  }
});
document.addEventListener("click", e => {
  if (!e.target.closest("#search-form")) results.hidden = true;
  if (mobile.matches && !e.target.closest("nav, #menu")) setMenu(false);
  if (!e.target.closest(".version-picker")) document.querySelector(".version-picker").open = false;
});
search.addEventListener("focus", renderResults);

const article = document.querySelector("article");
if (currentPage === "get-started/script-folders.html") {
  article.classList.add("script-folder-guide");
  for (const table of article.querySelectorAll("table")) {
    const scroll = document.createElement("div");
    scroll.className = "table-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Script folders table");
    table.before(scroll);
    scroll.append(table);
  }
}
if (currentPage === "startup/attribute-reference.html") {
  article.classList.add("attribute-reference");
  const table = article.querySelector("table");
  if (table) {
    const scroll = document.createElement("div");
    scroll.className = "table-scroll";
    scroll.tabIndex = 0;
    scroll.setAttribute("role", "region");
    scroll.setAttribute("aria-label", "Vanilla Minecraft attributes");
    table.before(scroll);
    scroll.append(table);
  }
}
for (const code of article.querySelectorAll("pre > code")) {
  const language = code.closest('[class*="language-"]');
  if (!language) code.classList.add("language-javascript");
  const pre = code.parentElement;
  const wrapper = document.createElement("div");
  wrapper.className = "snippet";
  pre.before(wrapper);
  wrapper.append(pre);
  const copy = document.createElement("button");
  copy.className = "copy";
  copy.textContent = "Copy";
  copy.setAttribute("aria-label", "Copy code");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      copy.textContent = "Selected";
    }
    setTimeout(() => { copy.textContent = "Copy"; }, 1700);
  });
  wrapper.append(copy);
}
for (const title of article.querySelectorAll("h2,h3")) {
  if (title.textContent.trim() === "Issues") title.classList.add("issue-title");
}
if (document.body.classList.contains("home")) {
  const actions = article.querySelectorAll(":scope > p")[1];
  if (actions) actions.classList.add("actions");
  const cards = document.createElement("div");
  cards.className = "cards";
  const recommended = article.querySelector("#find-a-task");
  if (recommended) {
    recommended.after(cards);
    while (cards.nextElementSibling?.matches("h3")) {
      const heading = cards.nextElementSibling;
      const description = heading.nextElementSibling;
      const card = document.createElement("div");
      card.append(heading);
      if (description?.matches("p")) card.append(description);
      cards.append(card);
    }
  }
}
if (document.body.classList.contains("directory")) {
  const heading = article.querySelector("#articles");
  if (heading?.nextElementSibling?.matches("ul")) {
    const list = heading.nextElementSibling;
    const filter = document.createElement("input");
    filter.type = "search";
    filter.placeholder = "Search articles";
    filter.setAttribute("aria-label", "Search articles in this section");
    filter.className = "local-filter";
    list.before(filter);
    list.classList.add("articles");
    filter.addEventListener("input", () => {
      for (const item of list.children) item.hidden = !item.textContent.toLowerCase().includes(filter.value.trim().toLowerCase());
    });
  }
}

// Give each example a file location and keep the existing code-copy button.
if (!document.body.classList.contains("directory")) {
  const snippets = [...article.querySelectorAll(".snippet")];
  const folderPattern = /kubejs\/(startup|server|client)_scripts\//;
  const slug = currentPage.split("/").at(-1).replace(/\.html$/, "");
  const articleFolder = currentPage.split("/")[0];
  const contexts = [];
  for (const [index, snippet] of snippets.entries()) {
    const code = snippet.querySelector("code");
    const language = code.closest('[class*="language-"]')?.className || "";
    const javascript = language.includes("javascript") || language.includes("language-js");
    let explicitPath = null;
    for (const paragraph of article.querySelectorAll("p")) {
      if (!(paragraph.compareDocumentPosition(snippet) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
      const match = paragraph.textContent.match(/kubejs\/(startup|server|client)_scripts\/[\w.-]+\.js/);
      if (match) explicitPath = match[0];
    }
    let folder = ["startup", "server", "client"].includes(articleFolder) ? articleFolder : null;
    if (javascript && !folder) {
      for (const paragraph of article.querySelectorAll("p")) {
        if (!(paragraph.compareDocumentPosition(snippet) & Node.DOCUMENT_POSITION_FOLLOWING)) continue;
        const match = paragraph.textContent.match(folderPattern);
        if (match) folder = match[1];
      }
      if (/StartupEvents\./.test(code.textContent)) folder = "startup";
      else if (/ServerEvents\.|BlockEvents\.|PlayerEvents\.|LevelEvents\./.test(code.textContent)) folder ||= "server";
    }
    const toolbar = document.createElement("div");
    toolbar.className = "snippet-toolbar";
    const caption = document.createElement("code");
    if (javascript && folder) {
      const file = explicitPath || `kubejs/${folder}_scripts/${slug}${index ? "-" + (index + 1) : ""}.js`;
      caption.textContent = file;
      const copyPath = document.createElement("button");
      copyPath.type = "button";
      copyPath.textContent = "Copy path";
      copyPath.setAttribute("aria-label", "Copy script path");
      copyPath.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(file);
          copyPath.textContent = "Copied";
        } catch { copyPath.textContent = "Select path"; }
        setTimeout(() => { copyPath.textContent = "Copy path"; }, 1700);
      });
      toolbar.append(caption, copyPath);
      contexts.push({folder, code: code.textContent});
    } else {
      caption.textContent = language.includes("powershell") ? "PowerShell" : language.includes("http") ? "HTTP request" : language.includes("java") ? "Java example" : "Example";
      toolbar.append(caption);
    }
    snippet.prepend(toolbar);
  }
  if (contexts.length) {
    const first = contexts[0];
    const panel = document.createElement("section");
    panel.className = "article-context";
    panel.setAttribute("aria-label", "Run this example");
    const label = document.createElement("strong");
    label.textContent = "Run this example";
    const instructions = document.createElement("p");
    instructions.textContent = first.folder === "startup" ? "Save the script in your instance and restart Minecraft." : first.folder === "client" ? "Save the script on the client and follow the steps below to run it." : /ServerEvents\.recipes|ServerEvents\.tags/.test(first.code) ? "Save the script, then run /reload in the world or on the server." : "Save the script and start the server or reopen the world. Then follow the steps below.";
    panel.append(label, instructions);
    const folderParagraph = [...article.querySelectorAll(":scope > p")].find(p => /^Folder\s+kubejs\//.test(p.textContent));
    if (folderParagraph) folderParagraph.replaceWith(panel);
    else article.querySelector("h1").after(panel);
    const related = document.createElement("section");
    related.className = "article-related";
    const heading = document.createElement("h2");
    heading.textContent = "Related guides";
    const links = document.createElement("div");
    const destinations = [["get-started/script-folders.html", "Choose a script folder"], ["scripting/index.html", "Scripting basics"], [first.folder + "/index.html", "Browse " + first.folder + " scripts"]];
    if (first.code.includes("persistentData")) destinations.push(["scripting/persistent-data.html", "Persistent data"]);
    if (first.code.includes("global.")) destinations.push(["scripting/global.html", "Global object"]);
    for (const [path, title] of destinations) if (path !== currentPage) links.append(pageLink(path, title));
    related.append(heading, links);
    article.append(related);
  }
}
renderPageDetails();
