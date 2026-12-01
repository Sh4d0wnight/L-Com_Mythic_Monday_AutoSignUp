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

(async function () {
    "use strict";
    const SearchHeading = "Mythischer Montag";
    //Input Felder IDs über aria-labelledby
    const DC_Tag_input_field = 'input[aria-labelledby="i1 i4"]';
    const Char_name_input_field = 'input[aria-labelledby="i6 i9"]';
    const Key_level_input_field = 'input[aria-labelledby="i23 i26"]';
    const gear_lvl_input_field = 'input[aria-labelledby="i45 i48"]';

    const aria_label_field = 'div[aria-label="%s"]';

    if (!matchStarttext(SearchHeading)) {
        return;
    }

    console.log(matchStarttext(SearchHeading));
    console.log("Script is running");
    const character_data = await character_data_fetcher({realm: "antonidas", name: "Testuser"});

    console.log("DC Tag hinzufügen");
    insertText(DC_Tag_input_field, "Testuser");
    insertText(Char_name_input_field, "Test-Test");
    insertText(Key_level_input_field, "+16");
    insertText(gear_lvl_input_field, character_data.gear.item_level_equipped);
    clickCheckbox(data_mapper(character_data.class, class_mapper, aria_label_field));
    clickCheckbox(data_mapper(character_data.active_spec_role, role_mapper, aria_label_field));

})();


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