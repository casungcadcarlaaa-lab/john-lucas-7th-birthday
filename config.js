/**
 * ============================================================================
 *  JOHN LUCAS'S 7TH BIRTHDAY — PARTY CONFIGURATION
 * ============================================================================
 */

window.PARTY_CONFIG = {
  nephewName: "John Lucas",
  turningAge: 7,
  dragonCompanionName: "Shadowbolt",
  invitationSubtitle:
    "By Decree of the Dragon Council, you are summoned to celebrate, feast, and soar in honor of our newest Level 7 Dragon Rider!",

  // Explicit Philippine Time (UTC+8) for exact countdown & calendar accuracy
  partyDateISO: "2027-01-07T14:00:00+08:00",
  partyDateDisplay: "Thursday, January 7, 2027",
  partyTimeDisplay: "2:00 PM - 5:00 PM",

  // Location (Zone 5, Sto. Domingo, Calabanga, Camarines Sur)
  venueName: "Zone 5, Sto. Domingo",
  venueAddress: "Calabanga, Camarines Sur",
  venueFullAddress: "Zone 5, Sto. Domingo, Calabanga, Camarines Sur",
  // Barangay Sto. Domingo reference coordinates (13.7096, 123.1742) — replace with exact house pin if desired
  mapLatitude: 13.7096,
  mapLongitude: 123.1742,
  mapsQuery: "Zone 5, Sto. Domingo, Calabanga, Camarines Sur",

  // Dress Code
  dressCode: "Wear Your Best",

  // 5-Picture Gallery for John Lucas (add image paths like "photos/1.jpg" later!)
  lucasPhotos: [
    { src: "", label: "Frame 1", caption: "Our Level 7 Dragon Rider" },
    { src: "", label: "Frame 2", caption: "Ready for Adventure" },
    { src: "", label: "Frame 3", caption: "Big Smiles & Big Dreams" },
    { src: "", label: "Frame 4", caption: "Hero in the Making" },
    { src: "", label: "Frame 5", caption: "Turning 7 in Style!" }
  ],

  // The 7 Sacred Birthday Traditions
  sevenTraditions: [
    {
      id: "balloons",
      icon: "🎈",
      title: "7 Balloons",
      subtitle: "Sky-high wishes for John Lucas",
      note: "",
      names: [
        "Jao",
        "Zymon",
        "Kuya Cardo",
        "Vinson",
        "Ishan",
        "Kuya Jp",
        "Akiles"
      ]
    },
    {
      id: "flowers",
      icon: "🌸",
      title: "7 Flowers",
      subtitle: "Blooms of joy & kindness",
      note: "",
      names: [
        "Ate Faye",
        "Cheska",
        "Julia",
        "Bina",
        "Marga",
        "Princess",
        "Ate Elise"
      ]
    },
    {
      id: "gifts",
      icon: "🎁",
      title: "7 Gifts",
      subtitle: "Treasures for the young Rider",
      note: "",
      names: [
        "Tita Mhelody",
        "Tita Virgie",
        "Kuya Bodong",
        "Tita Crisline",
        "Tita Talyo",
        "Kuya Kib",
        "Tita Sionny"
      ]
    },
    {
      id: "bills",
      icon: "💵",
      title: "7 Bills",
      subtitle: "Dragon Gold Blessing",
      note: "Any bill from the heart 💖",
      names: [
        "Ninang Rosalinda",
        "Ninang Bem",
        "Ninang Abing",
        "Tita Rosalie",
        "Ninang Junior",
        "Lolo Marlon",
        "Lolo Elbert"
      ]
    }
  ],

  accentTheme: "nightshadow"
};
