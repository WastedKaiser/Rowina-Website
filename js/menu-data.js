/*
 * Speisekarte Rafaello Pizzeria & Ristorante
 * Quelle: gedruckte Speisekarte (Facebook-Beitrag vom 7. November 2026).
 * Namen, Beschreibungen und Preise originalgetreu übernommen.
 * price: null = auf dem Foto der Karte nicht lesbar -> bitte vor Livegang ergänzen.
 */
window.RAFAELLO_MENU = [
  {
    id: "pizza",
    tab: "Pizza",
    groups: [
      {
        title: "Pizza",
        note: "Jede Pizza Doppelboden mit Tomatensauce und Mozzarella · Pizza auch glutenfrei + € 3,90",
        sizes: ["Single 33 cm", "Mittel 40 cm", "Familie 50 cm"],
        items: [
          { nr: "110", name: "Margherita", prices: ["10,00", "16,50", "22,90"] },
          { nr: "111", name: "Funghi", desc: "fr. Champignons", prices: ["10,90", "17,50", "23,90"] },
          { nr: "112", name: "Carciofini", desc: "Artischoken", prices: ["10,90", "17,50", "23,90"] },
          { nr: "113", name: "Cardinale", desc: "Schinken", prices: ["10,90", "17,50", "23,90"] },
          { nr: "114", name: "Bolognese", desc: "Fleischsauce", prices: ["11,90", "17,90", "24,90"] },
          { nr: "115", name: "Salami", desc: "Salami", prices: ["11,90", "17,90", "24,90"] },
          { nr: "116", name: "Hawaii", desc: "Schinken, Ananas", prices: ["12,90", "18,50", "25,90"] },
          { nr: "117", name: "Siciliana", desc: "Sardellen, Kapern, Oliven", prices: ["12,90", "19,90", "24,90"] },
          { nr: "118", name: "Vegetariana", desc: "verschiedenes Gemüse der Saison", prices: ["12,50", "18,90", "26,90"] },
          { nr: "119", name: "Tonno", desc: "Thunfisch", prices: ["12,50", "18,90", "25,90"] },
          { nr: "120", name: "Mozzarella", desc: "Tomatenscheiben und frisches Basilikum", prices: ["12,50", "18,90", "25,90"] },
          { nr: "121", name: "Don Giovanni", desc: "Speck und Ei", prices: ["12,90", "18,90", "26,90"] },
          { nr: "122", name: "Provenciale", desc: "Schinken, Speck, Mais, Pfefferoni", prices: ["12,90", "18,90", "26,90"] },
          { nr: "123", name: "Diavolo", desc: "pikante Salami, Sardellen, Pfefferoni", prices: ["12,90", "19,90", "26,90"] },
          { nr: "124", name: "Quattro Formaggi", desc: "4 verschiedene Käsesorten", prices: ["12,90", "19,90", "27,90"] },
          { nr: "125", name: "Frutti di Mare", desc: "Meeresfrüchte", prices: ["12,90", "18,90", "25,90"] },
          { nr: "126", name: "Spinaci", desc: "Spinat, Schafkäse", prices: ["13,90", "20,90", "28,90"] },
          { nr: "127", name: "Gamberoni", desc: "Shrimps, Zwiebel, Jalapenos", prices: ["12,90", "18,90", "26,90"] },
          { nr: "128", name: "Capone", desc: "Schinken, Salami, Champignons, Zwiebel", prices: null },
          { nr: "129", name: "Contadina", desc: "Speck, Spinat, Zwiebel", prices: ["12,90", "18,90", "26,90"] },
          { nr: "130", name: "Salami Picanto", desc: "Pikante Salami", prices: ["12,90", "18,90", "26,90"] },
          { nr: "131", name: "Pizzastangerl", desc: "4 Stk. mit / ohne Knoblauch", price: "4,50" },
          { nr: "132", name: "Mafioso", desc: "(Scharf) Schinken, Salami, Zwiebel, Mais", prices: ["13,90", "19,90", "24,90"] },
          { nr: "133", name: "Wunschpizza", desc: "4 Zutaten nach Wahl", prices: ["14,90", "20,90", "26,90"] }
        ]
      },
      {
        title: "American Hot",
        note: "Jede Pizza Doppelboden mit Tomatensauce und Mozzarella",
        items: [
          { nr: "137", name: "San Francisco", desc: "Basilikum und Tomatenscheiben", price: "17,90" },
          { nr: "138", name: "New York", desc: "Prosciutto und Rucola", price: "17,90" },
          { nr: "139", name: "San Jose", desc: "Schinken, Salami und Champignons", price: "18,90" },
          { nr: "140", name: "Washington", desc: "Gorgonzola, Blattspinat und Ei", price: "18,90" },
          { nr: "141", name: "Texas", desc: "Melanzani und Zwiebel", price: "17,90" },
          { nr: "142", name: "Georgia", desc: "Hühnerfleisch, Paprika und Mais", price: "18,90" },
          { nr: "143", name: "Atlanta", desc: "Fleischsauce, Mais und Zwiebel", price: "18,90" },
          { nr: "144", name: "Dallas", desc: "Schinken, Speck, Pfefferoni und Mais", price: "19,90" },
          { nr: "145", name: "Detroit", desc: "4 verschiedene Käsesorten", price: "19,90" },
          { nr: "146", name: "Seattle", desc: "Spinat und Schafkäse", price: "18,90" },
          { nr: "147", name: "Orlando", desc: "Salami", price: "17,90" },
          { nr: "148", name: "Arkansas", desc: "Speck und Ei", price: "18,90" }
        ]
      }
    ]
  },
  {
    id: "burger",
    tab: "Burger & Fingerfood",
    groups: [
      {
        title: "Burgers",
        note: "Alle Burger XL mit 180 g Patty",
        items: [
          { nr: "", name: "Cheeseburger", desc: "100% Rindfleisch mit Salat, Salzgurken & Amerikansauce", price: "12,90" },
          { nr: "B2", name: "Cheeseburger Menü", desc: "100% Rindfleisch mit Salat, Salzgurken & Amerikansauce + Pommes + 0,33L Pepsi", price: "15,90" },
          { nr: "B6", name: "BBQ Burger Menü", desc: "100% Rindfleisch mit Speck, Käse, Salat, Tomaten und BBQ Sauce + Pommes + 0,33L Pepsi", price: "17,90" },
          { nr: "B8", name: "Crispy Chicken Burger Menü", desc: "mit Salat, Tomaten und Americansauce + Pommes + 0,33L Pepsi", price: "17,90" },
          { nr: "B9", name: "Chili Burger Menü", desc: "mit Salat, Tomaten, Jalapenos, Käse, Americansauce + Pommes + 0,33L Pepsi", price: "17,90" },
          { nr: "B12", name: "Fischburger Menü", desc: "mit Salat, Salzgurken und Sauce Tartare + Pommes + 0,33L Pepsi", price: "16,90" }
        ]
      },
      {
        title: "Finger Food",
        items: [
          { nr: "", name: "Chicken Nuggets", desc: "10 Stk. mit Pommes", price: "10,90" },
          { nr: "B14", name: "Chicken Wings", desc: "10 Stk. mit Pommes", price: "13,90" },
          { nr: "", name: "Chili Cheese Nuggets", desc: "5 Stk. oder 9 Stk.", price: null },
          { nr: "B16", name: "Crunchy Shrimps", desc: "8 Stk. mit Pommes", price: null }
        ]
      }
    ]
  },
  {
    id: "vorspeisen",
    tab: "Vorspeisen & Salate",
    groups: [
      {
        title: "Antipasti",
        items: [
          { nr: "01", name: "Bruschetta Tomaten", desc: "Bruschetta mit Tomaten, Basilikum, Knoblauch und Olivenöl", price: "7,90" },
          { nr: "02", name: "Vitello Tonnato", desc: "Rosa gebratenes Kalbfleisch auf feinem Thunfisch mit Kapern", price: "14,90" },
          { nr: "03", name: "Gamberoni Aglio Peperoncino", desc: "In Olivenöl mit Knoblauch und Chili gebratenen Wildgarnelen und Hausbrot", price: "16,90" },
          { nr: "04", name: "Beef Tartare", desc: "Pikantes Beef Tartare vom Rind mit hausgemachtem Brot", price: "16,90" }
        ]
      },
      {
        title: "Suppen",
        items: [
          { nr: "08", name: "Minestrone", desc: "Gemüse", price: "5,90" },
          { nr: "09", name: "Crema Pomodoro", desc: "Tomatencremesuppe mit fr. Basilikum", price: "5,90" },
          { nr: "10", name: "Knoblauchsuppe", price: "5,90" },
          { nr: "11", name: "Frittatensuppe", price: "5,20" }
        ]
      },
      {
        title: "Salate",
        items: [
          { nr: "15", name: "Gurkensalat", price: "4,90" },
          { nr: "16", name: "Tomatensalat", price: "4,90" },
          { nr: "17", name: "Kartoffelsalat", price: "4,90" },
          { nr: "18", name: "Grüner Salat", variants: [["klein", "4,20"], ["groß", "5,90"]] },
          { nr: "19", name: "Gemischter Salat", variants: [["klein", "4,20"], ["groß", "5,90"]] },
          { nr: "20", name: "Schafskäse Salat", price: "11,90" },
          { nr: "21", name: "Thunfisch Salat", price: "11,90" },
          { nr: "22", name: "Hühnerstreifen Salat", price: "11,90" },
          { nr: "23", name: "Frutti di Mare", desc: "gem. Salat mit Meeresfrüchte", price: "14,90" },
          { nr: "24", name: "Backhendlsalat", price: "12,90" }
        ]
      }
    ]
  },
  {
    id: "pasta",
    tab: "Pasta & Risotto",
    groups: [
      {
        title: "Pasta",
        note: "Pasta auch glutenfrei + € 3,90",
        items: [
          { nr: "51", name: "Tagliatelle Spinaci-Salmone", desc: "Bandnudeln mit Spinat und Lachs in Rosasauce", price: "18,90" },
          { nr: "52", name: "Tagliatelle Polo e Funghi", desc: "Bandnudel mit Hühnerstreifen und Champignons", price: "14,90" },
          { nr: "53", name: "Spaghetti Bolognese", desc: "Pasta mit Fleischsauce", price: "13,90" },
          { nr: "54", name: "Spaghetti Carbonara", desc: "mit Speck, Ei in Oberssauce", price: "13,90" },
          { nr: "55", name: "Steinpilz Pasta", desc: "mit Schafkäse, Speck", price: "17,90" },
          { nr: "56", name: "Penne del Padrone", desc: "Hühnerstreifen, Petersilien, Oberssauce, Grana Padano", price: "14,90" },
          { nr: "57", name: "Penne Arrabiata", desc: "Speck, scharfe Pfefferoni, Knoblauch und Tomatensauce", price: "14,90" },
          { nr: "58", name: "Spaghetti al Gamberetti", desc: "Shrimps, frische Tomaten, Tomaten, Oberssauce, Ruccola", price: "16,90" }
        ]
      },
      {
        title: "Risotto",
        items: [
          { nr: "33", name: "Risotto con Manzo", desc: "Trüffelrisotto mit rosa gebratenen Rinderfiletscheiben", price: "19,90" },
          { nr: "34", name: "Gemüse Risotto", desc: "Risotto mit verschiedenem Gemüse", price: "13,90" },
          { nr: "35", name: "Risotto con Pollo", desc: "Risotto mit Champignons und Hühnerbrust", price: "14,90" },
          { nr: "36", name: "Frutti di Mare", desc: "mit Meeresfrüchte", price: "17,90" }
        ]
      },
      {
        title: "Al Forno",
        items: [
          { nr: "28", name: "Lasagne al Forno", desc: "Original Fleisch-Lasagne (Rind)", price: "14,90" },
          { nr: "29", name: "Broccoli al Forno", desc: "Broccoli, Schinken, Bratkartoffeln, Käse überbacken", price: "13,90" },
          { nr: "30", name: "Zucchini al Forno", desc: "Zucchini, Bratkartoffeln, Käse überbacken", price: "13,90" }
        ]
      }
    ]
  },
  {
    id: "hauptspeisen",
    tab: "Fleisch & Fisch",
    groups: [
      {
        title: "Carne",
        items: [
          { nr: "63", name: "Spare-Ribs", variants: [["1 Stück mit Bratkartoffeln und Dip", "15,90"], ["2 Stück mit Bratkartoffeln und Dip", "27,90"]] },
          { nr: "64", name: "Zwiebelrostbraten", desc: "in brauner Sauce, mit Röstzwiebel und dazu Bratkartoffeln", price: "19,90" },
          { nr: "65", name: "Grillteller", desc: "Versch. Fleischsorten mit Bratkartoffeln", price: "24,90" },
          { nr: "66", name: "Naturschnitzel in Pilzsauce", desc: "Hühnerbrust gegrillt in Pilzsauce, dazu Reis", price: "16,90" },
          { nr: "67", name: "Schweinefilet", desc: "in Gorgonzolasauce mit Gnocchi", price: "15,90" },
          { nr: "68", name: "Hühnerpfanne", desc: "Hühnerbrust in Rahmsauce mit Erbsen, dazu Reis", price: "15,90" },
          { nr: "69", name: "Knoblauchpfanne", desc: "Rinderfilet in Knoblauchsauce mit Bratkartoffeln", price: "19,90" },
          { nr: "70", name: "Hühnerbrust gegrillt", desc: "mit Reis", price: "14,90" },
          { nr: "71", name: "Schweinefilet", desc: "mit Speckmantel, Braunersauce dazu Bratkartoffeln", price: "16,90" },
          { nr: "72", name: "Hühnerbrust Mexico", desc: "gegrillte Hühnerfleisch, scharfe Mexicanische Sauce", price: "16,90" },
          { nr: "73", name: "Filetto di Manzo al Pepe (220 g)", desc: "gegrillter Rindslungenbraten, grüne Pfeffersauce, Rosmarinkartoffeln", price: "28,90" },
          { nr: "74", name: "Costoletta d'Angelo alla Griglia", desc: "Gegrillte Lammkotelett, Rosmarinkartoffeln, gegrillte Gemüse", price: "29,90" }
        ]
      },
      {
        title: "Gebackenes",
        items: [
          { nr: "40", name: "Schweineschnitzel", desc: "mit Pommes", price: "12,90" },
          { nr: "41", name: "Cordon Bleu", desc: "mit Pommes", price: "14,90" },
          { nr: "42", name: "Bauern Cordon Bleu", desc: "mit Pommes", price: "15,90" },
          { nr: "43", name: "Cordon Bleu Hawaii", desc: "mit Schinken, Ananas, Käse, Pommes", price: "15,90" },
          { nr: "44", name: "Cordon Bleu Diavolo", desc: "mit Salami, scharfe Pfefferoni, Zwiebel, Pommes", price: "15,90" },
          { nr: "45", name: "Geb. Emmentaler", desc: "mit Salat und Sauce Tartare", price: "11,90" },
          { nr: "46", name: "Geb. Champignons", desc: "mit Salat und Sauce Tartare", price: "11,90" },
          { nr: "47", name: "Geb. Camembert", desc: "mit Salat und Preiselbeere", price: "11,90" }
        ]
      },
      {
        title: "Frutti di Mare",
        items: [
          { nr: "81", name: "Gamberoni alla Griglia", desc: "gegrillte Wildgarnelen mit Knoblauch und Zitrone mariniert auf Spaghetti Aglio e Olio (scharf)", price: "23,90" },
          { nr: "82", name: "Cozze al Vino Bianco", desc: "frische Miesmuscheln in geschmackvoller Weißweinsauce, dazu Weissbrot", price: "14,90" },
          { nr: "83", name: "Fischteller", desc: "gegrillte Calamari, Scampi und Lachsfilet mit Petersilkartoffeln", price: "28,90" },
          { nr: "84", name: "Lachs gegrillt", desc: "mit Petersilkartoffeln", price: "18,90" },
          { nr: "85", name: "Zander gegrillt", desc: "gegrillt oder gebacken mit Petersilkartoffeln", price: "16,90" },
          { nr: "86", name: "Scholle gebacken", desc: "mit Petersilkartoffeln", price: "14,90" },
          { nr: "87", name: "Calamari gegrillt", desc: "mit Petersilkartoffeln", price: "17,90" },
          { nr: "88", name: "Scampi gegrillt", desc: "mit Reis", price: "18,90" }
        ]
      },
      {
        title: "Österreichische Speisen",
        items: [
          { nr: "76", name: "Eiernockerl", desc: "mit grünem Salat", price: "11,90" },
          { nr: "77", name: "Käsespätzle", desc: "mit grünem Salat", price: "11,90" },
          { nr: "78", name: "Geröstete Knödel", desc: "mit Ei und grünem Salat", price: "11,90" },
          { nr: "79", name: "Semmelknödel", desc: "mit Champignonssauce", price: "11,90" }
        ]
      },
      {
        title: "Beilagen",
        items: [
          { nr: "91", name: "Reis", price: "3,50" },
          { nr: "92", name: "Pommes", price: "3,50" },
          { nr: "93", name: "Petersilkartoffeln", price: "3,50" },
          { nr: "94", name: "Bratkartoffel", price: "3,50" },
          { nr: "95", name: "Ketchup, Mayonnaise", price: "1,00" }
        ]
      }
    ]
  },
  {
    id: "desserts",
    tab: "Desserts",
    groups: [
      {
        title: "Desserts",
        items: [
          { nr: "98", name: "Tiramisu", price: "5,90" },
          { nr: "99", name: "Profiteroles", price: "5,90" },
          { nr: "100", name: "Mohr im Hemd", price: "5,90" },
          { nr: "101", name: "Palatschinken", desc: "mit Marmelade oder Schokolade", price: "5,90" },
          { nr: "102", name: "Apfelstrudel", price: "5,90" },
          { nr: "103", name: "Topfenstrudel", price: "5,90" },
          { nr: "104", name: "Apfelpalatschinken", price: "6,90" },
          { nr: "105", name: "Topfenpalatschinken", desc: "mit Vanillesauce", price: "6,90" }
        ]
      }
    ]
  },
  {
    id: "getraenke",
    tab: "Getränke",
    groups: [
      {
        title: "Alkoholfrei",
        items: [
          { name: "Pepsi", desc: "Dose 0,33 l", price: "2,50" },
          { name: "Coca Cola", desc: "Dose 0,33 l", price: "2,90" },
          { name: "Coca Cola / Cola Light", desc: "0,50 l", price: "3,50" },
          { name: "Fanta / Sprite", desc: "0,50 l", price: "3,50" },
          { name: "Almdudler", desc: "0,50 l", price: "3,50" },
          { name: "Eistee Zitrone / Pfirsich", desc: "0,50 l", price: "3,50" },
          { name: "Red Bull", desc: "0,25 l", price: "4,20" },
          { name: "Cola / Cola Light", desc: "2,00 l", price: "5,70" },
          { name: "Fanta / Sprite", desc: "2,00 l", price: "5,70" },
          { name: "Almdudler", desc: "2,00 l", price: "5,70" },
          { name: "Coca Cola", desc: "1,50 l", price: "5,50" }
        ]
      },
      {
        title: "Bier, Wein & Spirituosen",
        items: [
          { name: "Bier Dose", desc: "0,50 l", price: "3,20" },
          { name: "Dosen Bier (6 Stk.)", desc: "0,50 l", price: "15,90" },
          { name: "Rot oder Weißwein", desc: "1,00 l", price: "8,90" },
          { name: "Valpolicella", desc: "0,70 l", price: "19,90" },
          { name: "Chianti", desc: "0,70 l", price: "19,90" },
          { name: "Lambrusco", desc: "0,70 l", price: "19,90" },
          { name: "Vodka", desc: "0,70 l", price: "26,90" }
        ]
      }
    ]
  }
];
