const class_mapper = {
    "Druid": "Druide",
    "Mage": "Magier",
    "Warlock": "Hexenmeister",
    "Rogue": "Schurke",
    "Hunter": "Jäger",
    "Priest": "Priester",
    "Death Knight": "Todesritter",
    "Paladin": "Paladin",
    "Shaman": "Schamane",
    "Monk": "Mönch",
    "Demon Hunter": "Dämonenjäger",
    "Warrior": "Krieger",
    "Evoker": "Rufer (Verheerung oder Bewahrung)",
    "Evoker (Augmentation)": "Rufer (Verstärkung)"
};

const role_mapper = {
    "TANK": "Tank",
    "DD Range": "DD Fernkampf",
    "DD Melee": "DD Nahkampf",
    "HEALING": "Heiler"
};

const specTypeMap = {
    // Range DD
    Affliction: "DD Range",
    Demonology: "DD Range",
    Destruction: "DD Range",
    Balance: "DD Range",
    Devastation: "DD Range",
    Augmentation: "DD Range",
    BeastMastery: "DD Range",
    Marksmanship: "DD Range",
    Arcane: "DD Range",
    Fire: "DD Range",
    Frost: "DD Range",
    Shadow: "DD Range",
    Elemental: "DD Range",

    // Melee DD
    Arms: "DD Melee",
    Fury: "DD Melee",
    Retribution: "DD Melee",
    Enhancement: "DD Melee",
    Havoc: "DD Melee",
    Windwalker: "DD Melee",
    Feral: "DD Melee",
    Unholy: "DD Melee",
    FrostDK: "DD Melee",
    Survival: "DD Melee",
    Assassination: "DD Melee",
    Outlaw: "DD Melee",
    Subtlety: "DD Melee"
};

const mentor_mapper = {
    "Yes": "Ich möchte, falls vorhanden, einen Mentor in meiner Gruppe haben",
    "No": "Ich kenne die Dungeons gut und bin bereit, als Mentor mitzugehen, auch wenn ich dadurch unter Umständen kleinere Steine laufe"
};

const level_mapper = {
    "Mythic 0": "M0",
    "Mythic +": "M+",
    "Same": "Etwa auf der Höhe meines Schlüsselsteins",
    "Higher": "Über der Höhe von meinem Schlüsselstein",
    "Lower": "Unter der Höhe meines Schlüsselsteins",
    "IDC": "Völlig egal, Hauptsache spielen und Spass haben"
};