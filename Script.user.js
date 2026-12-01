// ==UserScript==
// @name AutoFiller for Mythic Monday
// @namespace LearningCom
// @version 0.0.1
// @match https://docs.google.com/*
// @resource POPUP_HTML https://raw.githubusercontent.com/Sh4d0wnight/L-Com_Mythic_Monday_AutoSignUp/refs/heads/main/popup.html
// @resource POPUP_CSS https://raw.githubusercontent.com/Sh4d0wnight/L-Com_Mythic_Monday_AutoSignUp/refs/heads/main/design.css
// @require https://raw.githubusercontent.com/Sh4d0wnight/L-Com_Mythic_Monday_AutoSignUp/refs/heads/main/Mapper.js
// @grant  GM_getResourceText
// @grant  GM_addStyle
// ==/UserScript==

const SearchHeading = "Mythischer Montag";
//Input Felder IDs über aria-labelledby
const DC_Tag_input_field = 'input[aria-labelledby="i1 i4"]';
const Char_name_input_field = 'input[aria-labelledby="i6 i9"]';
const Key_level_input_field = 'input[aria-labelledby="i23 i26"]';
const gear_lvl_input_field = 'input[aria-labelledby="i45 i48"]';
const aria_label_field = 'div[aria-label="%s"]';

(async function () {
    "use strict";

    if (!matchStarttext(SearchHeading)) {
        return;
    }

    const css = GM_getResourceText("POPUP_CSS");
    GM_addStyle(css);

    const html = GM_getResourceText("POPUP_HTML");
    const popup = document.createElement("iframe");
    popup.id = "popup";
    Object.assign(popup.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        width: "350px",
        height: "420px",
        border: "none",
        borderRadius: "8px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
        zIndex: "999999",
        backgroundColor: "#fff"
    });
    document.body.appendChild(popup);

    const iframeDoc = popup.contentDocument;
    const iframeWin = popup.contentWindow;

    let safeHtml = html;
    if (iframeWin.trustedTypes && iframeWin.trustedTypes.createPolicy) {
        const policy = iframeWin.trustedTypes.createPolicy("mm-popup", {
            createHTML: (str) => str
        });
        safeHtml = policy.createHTML(html);
    }

    iframeDoc.body.innerHTML = safeHtml;

    const styleEl = iframeDoc.createElement("style");
    styleEl.textContent = css;
    iframeDoc.head.appendChild(styleEl);


    const fillButton = iframeDoc.getElementById("mm-fill-btn");
    if (fillButton) {
        fillButton.addEventListener("click", () => {
            const DiscordTag = iframeDoc.getElementById("mm-discord").value;
            const CharacterName = iframeDoc.getElementById("mm-charname").value;
            const KeyLevel = iframeDoc.getElementById("mm-keylevel").value;
            const realm = iframeDoc.getElementById("mm-realm").value;

            FillingForm(realm, DiscordTag, CharacterName, KeyLevel);
        });
    }
})();

async function FillingForm(realm, DiscordTag, CharacterName, KeyLevel) {
    const character_data = await character_data_fetcher({realm: realm, name: CharacterName});

    console.log("DC Tag hinzufügen");
    insertText(DC_Tag_input_field, DiscordTag);
    insertText(Char_name_input_field, CharacterName + "-" + realm);
    insertText(Key_level_input_field, KeyLevel);
    insertText(gear_lvl_input_field, character_data.gear.item_level_equipped);
    if (character_data.active_spec_name === "Augmentation") {
        character_data.class = "Evoker (Augmentation)";
    }

    if (character_data.active_spec_role === "DPS") {
        character_data.active_spec_role = data_mapper(character_data.active_spec, specTypeMap, "%s");
    }

    clickCheckbox(data_mapper(character_data.class, class_mapper, aria_label_field));
    clickCheckbox(data_mapper(character_data.active_spec_role, role_mapper, aria_label_field));
}

function matchStarttext(SearchHeading){
    const headings = document.querySelectorAll('[role="heading"][aria-level="1"]')
    for (let heading of headings){
        if (heading.textContent.includes(SearchHeading)){
            return true;
        }
    }
    return false;
}

function insertText(FieldID, InputText){
    const input = document.querySelector(FieldID);
    input.value = InputText;
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
}

function clickCheckbox(FieldID){
    const checkbox = document.querySelector(FieldID);
    let attempts = 0;
    const interval = setInterval(() => {
        if(checkbox.getAttribute('aria-checked') === "true" || attempts >= 10){
            clearInterval(interval);
            return;
        }
        console.log(checkbox.getAttribute('aria-checked'));
        checkbox.focus();
        checkbox.click();
        attempts++;
    }, 100);

}

function data_mapper(input, mapper, field){
    const mapped_data = mapper[input];
    return field.replace("%s", mapped_data);
}

async function character_data_fetcher(character_data) {
    const url = "https://raider.io/api/v1/characters/profile?region=eu&realm=" + character_data.realm + "&name=" + character_data.name + "&fields=gear";
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();

}