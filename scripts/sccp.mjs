import {MODULE_ID, TESTED_VERSIONS, isCrucible, openSettings, setting} from "./config.mjs";
import {registerDebug} from "./debug.mjs";
import {saveDebugFile} from "./debug-file.mjs";
import {registerHubModule} from "./hub.mjs";
import {registerTools} from "./menu.mjs";
import {registerTips, tipUsed} from "./tips.mjs";
import {onUpdateCombat as recordEscalation} from "./escalation.mjs";
import {onDeleteCombat, onUpdateCombat as watchHeroism, trackAllCombats, trackHeroism} from "./heroism.mjs";
import {applyModuleLanguage} from "./language.mjs";
import {escalationState, heroismState} from "./rules.mjs";
import {noticeNewVersions, runSelfTest} from "./selftest.mjs";
import {registerSettings} from "./settings.mjs";
import {
  escalationOf, forecast, heroismOf, onRenderCombatTracker, refreshTrackers, scheduleTurnRefresh
} from "./tracker.mjs";
import {registerUsage} from "./usage.mjs";

/**
 * "Show me" of the hover tips: let the first matching chip or badge of the combat tracker pulse. The tip sits in the
 * pulse strip, which is not inside an application element, so the library cannot search the window itself.
 * @param {string} selector
 */
function pulseInTracker(selector) {
  const target = ui.combat?.element?.querySelector(selector) ?? document.querySelector(`#combat ${selector}`);
  if ( !target ) return;
  target.classList.remove("sephral-tip-pulse");
  void target.offsetWidth;
  target.classList.add("sephral-tip-pulse");
  setTimeout(() => target.classList.remove("sephral-tip-pulse"), 2600);
}

Hooks.once("init", () => {
  if ( !isCrucible() ) return;
  registerHubModule({moduleId: MODULE_ID, tested: TESTED_VERSIONS});
  registerTools(MODULE_ID, {tools: [{id: "tracker", title: "SCCP.Menu.tracker", icon: "fa-solid fa-heart-pulse", category: "table", order: 60, open: () => ui.combat.renderPopout()}]});
  registerTips(MODULE_ID, [
    {key: "forecastHover", text: "SCCP.Tips.forecastHover", show: () => pulseInTracker(".sccp-forecast")},
    {key: "heroismHover", text: "SCCP.Tips.heroismHover", show: () => pulseInTracker(".sccp-heroism")},
    {key: "escalationHover", text: "SCCP.Tips.escalationHover", show: () => pulseInTracker(".sccp-escalation")},
    {key: "heroismAlert", text: "SCCP.Tips.heroismAlert", used: () => setting("heroismAlert") !== "notify", show: () => openSettings()},
    {key: "forecastVisibility", text: "SCCP.Tips.forecastVisibility", player: false,
      used: () => setting("forecastVisibility") !== "heroes", show: () => openSettings()}
  ]);
  registerSettings();
  registerDebug();
  registerUsage(MODULE_ID, {
    features: ["heroismPoint", "escalationRecorded", "settingsGear"],
    settings: ["forecastVisibility", "heroismAlert", "forecast"]
  });

  // A tip is done when the user has looked at what it points out (the tooltips of the chips and badges)
  const hovered = {".sccp-forecast": "forecastHover", ".sccp-heroism": "heroismHover", ".sccp-escalation": "escalationHover"};
  document.addEventListener("pointerover", event => {
    for ( const [selector, key] of Object.entries(hovered) ) {
      if ( event.target.closest?.(selector) ) tipUsed(MODULE_ID, key);
    }
  }, {passive: true});

  Hooks.on("renderCombatTracker", onRenderCombatTracker);
  Hooks.on("updateCombat", recordEscalation);
  Hooks.on("updateCombat", watchHeroism);
  Hooks.on("createCombat", trackHeroism);
  Hooks.on("deleteCombat", onDeleteCombat);
  Hooks.on("createCombatant", combatant => trackHeroism(combatant.parent));
  Hooks.on("deleteCombatant", combatant => trackHeroism(combatant.parent));

  // The initiative forecast follows AP, statuses and equipment of the combatants
  Hooks.on("updateActor", onActorChange);
  for ( const event of ["create", "update", "delete"] ) {
    Hooks.on(`${event}ActiveEffect`, effect => onActorChange(effect.parent));
    Hooks.on(`${event}Item`, item => onActorChange(item.parent));
  }

  game.modules.get(MODULE_ID).api = {
    /** The initiative a combatant would roll if the round ended now. */
    forecast,
    /** The Heroism meter of a combat. */
    heroism: combat => heroismOf(combat ?? game.combat),
    /** The escalation of a round, and who it hit in the current round of a combat. */
    escalation: combat => {
      combat ??= game.combat;
      return combat ? {...escalationState(combat.round), record: escalationOf(combat)} : null;
    },
    /** Pure rule helpers. */
    rules: {heroismState, escalationState},
    /** Redraw the module's parts of the combat tracker. */
    refresh: refreshTrackers,
    /** Check the Crucible integration (GM). */
    runSelfTest,
    /** Save the debug file of Sephral's modules (GM): about one chat message, or without an id the latest picture. */
    saveDebugFile: messageId => saveDebugFile(messageId ?? null, {moduleId: MODULE_ID})
  };
});

/** Applying a fixed module language loads its file; the version notice waits for it. */
let languageReady = Promise.resolve();

Hooks.once("i18nInit", () => {
  if ( !isCrucible() ) return;
  languageReady = applyModuleLanguage(game.settings.get(MODULE_ID, "uiLanguage"));
});

Hooks.once("ready", async () => {
  if ( !isCrucible() ) return;
  await languageReady;
  trackAllCombats();
  refreshTrackers();
  noticeNewVersions();
});

/* -------------------------------------------- */

/**
 * Redraw the forecast badges when an actor in the viewed combat changes.
 * @param {Actor|null} actor
 */
function onActorChange(actor) {
  if ( !(actor instanceof Actor) ) return;
  const combat = ui.combat?.viewed;
  if ( !combat?.combatants.some(c => c.actor === actor) ) return;
  scheduleTurnRefresh();
}
