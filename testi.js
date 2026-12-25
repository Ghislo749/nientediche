// TESTI DI "NIENTE DI CHE" — modifica qui, poi ricarica la pagina.
// Ogni testo ha due versioni: "it" (italiano) e "en" (inglese).
// Regole: lascia le virgolette "..." intorno al testo; dentro il testo usa \" per le virgolette doppie;
// non cancellare virgole e parentesi. Se la pagina diventa bianca, c'è un errore di sintassi qui.
const D = {
  "meta": {
    "wine": "Niente di che",
    "producer": "I Carpini",
    "place": {
      "it": "Pozzol Groppo (AL)",
      "en": "Pozzol Groppo (AL)"
    },
    "grape": "",
    "vintage": null,
    "style": {
      "it": "Vino bianco frizzante, fermentazione conclusa in bottiglia, sulle fecce",
      "en": "White semi-sparkling wine, fermentation finished in the bottle, on its lees"
    },
    "bottles_total": 120,
    "grapes_kg": 150,
    "sources_note": {
      "it": "Date e ore vengono dalle foto. Le note di degustazione sono mie, scritte durante la fermentazione. Dove manca un dato, manca.",
      "en": "Dates and times come from the photos. The tasting notes are mine, written during fermentation. Where a number is missing, it's missing."
    }
  },
  "chapters": [
    {
      "id": "why",
      "title": {
        "it": "Perché",
        "en": "Why"
      },
      "date": null,
      "text": {
        "it": "Avevo bisogno di scaricare un po' la testa e di tempo per me. Faccio lo sviluppatore, sto al pc tutto il giorno: volevo una sfida diversa. Il vino lo faccio da dieci anni aiutando la famiglia, e so che durante la vendemmia gli uomini lasciano sempre indietro dell'uva. Così ho deciso di farlo.",
        "en": "I needed to clear my head and have some time for myself. I'm a developer, on the PC all day: I wanted a different kind of challenge. I've been making wine for ten years helping my family, and I know that during harvest people always leave grapes behind. So I just decided to do it."
      },
      "voice": "ghislo",
      "photos": []
    },
    {
      "id": "harvest",
      "title": {
        "it": "La raccolta",
        "en": "The harvest"
      },
      "date": "2026-09-15/2026-09-16",
      "time": {
        "it": "da mattina a sera",
        "en": "morning to evening"
      },
      "text": {
        "it": "La vendemmia vera era finita la prima settimana di settembre. Il 15 e il 16 ho ripassato tutta la vigna per prendere quello che era rimasto, con mio padre Paolo. Più o meno un terzo per tipo, deciso non prima ma da quello che c'era:",
        "en": "The real harvest had ended in the first week of September. On the 15th and 16th I went back through the whole vineyard to pick what was left, with my father Paolo. Roughly a third of each, not decided in advance but by what was there:"
      },
      "thirds": [
        {
          "it": "Uva di San Martino: piccoli grappoli sui tralci alti, più indietro di maturazione e con più acidità.",
          "en": "San Martino grapes: small bunches on the high shoots, less ripe and with more acidity."
        },
        {
          "it": "Uva dimenticata: un grappolo qua e là lasciato sulle piante già vendemmiate.",
          "en": "Forgotten grapes: a bunch here and there left on vines already harvested."
        },
        {
          "it": "Piante mezze abbandonate per una frana: non potate, non trattate, sommerse dall'erba. Grappoli spargoli, acini piccolissimi, molto maturi, buccia dura e spessa. E, paradossalmente, sanissimi.",
          "en": "Vines half-abandoned after a landslide: not pruned, not treated, buried in vegetation. Loose bunches, tiny berries, very ripe, hard thick skins. And, paradoxically, very healthy."
        }
      ],
      "extra": {
        "it": "Circa 1,5 quintali in tutto. Ogni metà ha dormito una notte nel magazzino dove invecchiamo le bottiglie, a 15–18 °C.",
        "en": "About 150 kg in total. Each half spent a night in the warehouse where we age bottles, at 15–18 °C."
      },
      "photos": [
        "20260916_162759",
        "20260917_100638"
      ]
    },
    {
      "id": "press",
      "title": {
        "it": "La pressa",
        "en": "The press"
      },
      "date": "2026-09-17",
      "time": "12:30–15:02",
      "text": {
        "it": "Pressa a polmone, a grappolo intero: uva intera, con i raspi. I raspi lasciano spazio al mosto per scorrere giù nella pressa, così non serve stringere tanto: il liquido non si comprime, e vinaccioli e bucce non si rompono. Sempre l'idea di un'estrazione delicata. Ciclo soffice da bianco, fermato dopo poche pressate. L'estate è stata caldissima: le bucce erano già molto avanti e per un frizzante semplice non volevo estrarre troppo. Contatto con le bucce solo in pressa, brevissimo. Nel mosto: enzima pectolitico e 5 g di metabisolfito sui 150 kg. Poi in vasca d'acciaio.",
        "en": "Pneumatic press, whole cluster: whole bunches, stems and all. The stems leave room for the juice to run down through the press, so there's no need to squeeze hard: liquid can't be compressed, and the seeds and skins don't break. Always the idea of a gentle extraction. Soft white cycle, stopped after a few pressings. The summer was scorching: the skins were already far along, and for a simple semi-sparkling wine I didn't want to extract too much. Skin contact only in the press, very short. Into the juice: pectolytic enzyme and 5 g of metabisulphite on the 150 kg. Then into a steel tank."
      },
      "photos": [
        "20260917_123034",
        "20260917_123233",
        "20260917_123254",
        "20260917_140609",
        "20260917_140601",
        "20260917_150214",
        "20260917_150218"
      ]
    },
    {
      "id": "settling",
      "title": {
        "it": "Pulire il mosto",
        "en": "Cleaning the juice"
      },
      "date": "2026-09-18",
      "time": "09:42–18:06",
      "text": {
        "it": "Il mosto è pieno di pectine, che tengono le parti solide in sospensione. L'enzima le rompe: in una notte lo sporco scende sul fondo. La mattina dopo si prende il mosto pulito da sopra e si rimette in vasca; il fondo torbido resta fuori. È l'unica pulizia che questo vino ha avuto.",
        "en": "Grape juice is full of pectins, which keep the solids floating. The enzyme breaks them down: overnight the dirt sinks to the bottom. The next morning you take the clean juice off the top and put it back in the tank; the cloudy bottom stays out. It's the only cleaning this wine ever got."
      },
      "photos": [
        "20260918_094200",
        "20260918_094210",
        "20260918_100239",
        "20260918_094312",
        "20260918_180637",
        "20260919_112430",
        "20260919_172817"
      ]
    },
    {
      "id": "fermentation",
      "title": {
        "it": "Fermentazione",
        "en": "Fermentation"
      },
      "date": "2026-09-20/2026-09-29",
      "date_note": {
        "it": "Fermentazione spontanea. Dieci giorni di misure e assaggi, dal 20 al 29 settembre: l'ultimo giorno è quello dell'imbottigliamento.",
        "en": "Spontaneous fermentation. Ten days of readings and tastings, from 20 to 29 September: the last day is bottling day."
      },
      "data_ref": "fermentation",
      "photos": []
    },
    {
      "id": "bottling",
      "title": {
        "it": "Imbottigliato d'urgenza",
        "en": "Bottled in a hurry"
      },
      "date": "2026-09-29",
      "time": "15:37–18:15",
      "text": {
        "it": "Assaggiando sembrava che gli zuccheri fossero spariti: secchissimo. Per un frizzante serve un po' di zucchero in bottiglia, quindi travaso molto chirurgico a caduta, sul pulito, e subito in bottiglia, tappo a corona. L'idea era di catturare almeno la CO2 ancora intrappolata. 120 bottiglie.",
        "en": "Tasting it, the sugar seemed gone: bone dry. A sparkling wine needs a bit of sugar in the bottle, so a very surgical racking by gravity, off the lees, and straight into bottles with crown caps. At least we'd catch the CO2 still trapped in it, I thought. 120 bottles."
      },
      "photos": [
        "20260929_153729",
        "20260929_153734",
        "20260929_160308",
        "20260929_181537"
      ]
    },
    {
      "id": "lees",
      "title": {
        "it": "Le fecce",
        "en": "The lees"
      },
      "date": [
        "2026-10-01",
        "2026-10-03",
        "2026-10-05"
      ],
      "text": {
        "it": "Tre volte ho rimesso in sospensione lieviti e fecce nelle bottiglie. Poi basta: le ho lasciate depositare, per paura che troppa agitazione liberasse la poca CO2 nel collo della bottiglia (e per paura di riduzione dopo un assaggio).",
        "en": "Three times I stirred the yeast and lees back up in the bottles. Then I stopped: I let them settle, afraid that too much shaking would release the little CO2 in the neck (and afraid of reduction after one tasting)."
      },
      "photos": [
        "20261001_125526",
        "20261003_152725",
        "20261003_152758",
        "20261003_152846",
        "20261005_155222",
        "20261005_155226",
        "20261005_155237"
      ]
    },
    {
      "id": "name",
      "title": {
        "it": "Il nome",
        "en": "The name"
      },
      "date": "2026-11-21/2026-11-22",
      "date_note": {
        "it": "il 21 o il 22, non ricordo",
        "en": "the 21st or 22nd, I don't remember"
      },
      "place": "Mercato dei Vini FIVI, BolognaFiere",
      "text": {
        "it": "L'ho portato al Mercato dei Vini FIVI. Mio padre lo versava con me. Assaggiato con i ragazzi di Bruma (un locale che si chiama così per Bruma d'Autunno, il vino di mio padre) e tante altre persone: piaciuto, senza impegno. Io ho detto \"non è niente di che\". Il nome è venuto da lì, ridendo.",
        "en": "I brought it to the FIVI wine fair. My father poured it with me. Tasted with the guys from Bruma (a pub named after Bruma d'Autunno, my father's wine) and lots of other people: they liked it, no big deal. I said \"it's nothing special\" (\"non è niente di che\"). The name came from there, laughing."
      },
      "quote": {
        "it": "Un vino che non vuole pretendere di essere niente di che. Solo se stesso, da bere senza troppo impegno o regole mentali.",
        "en": "A wine that doesn't want to pretend to be anything special. Just itself, to be drunk without too much effort or mental rules."
      },
      "photos": []
    },
    {
      "id": "lab",
      "title": {
        "it": "L'analisi",
        "en": "The analysis"
      },
      "date": "2026-12-02",
      "text": {
        "it": "Campione portato al laboratorio, risultati in giornata. All'imbottigliamento non era secco come pensavo: lo zucchero c'era ancora, e ha continuato a fermentare in bottiglia. Oggi restano 1,7 g/L di zucchero e 2,5 bar. Le bollicine se le è fatte da solo.",
        "en": "Sample to the lab, results the same day. At bottling it wasn't as dry as I thought: the sugar was still there, and it kept fermenting in the bottle. Now there's 1.7 g/L of sugar left and 2.5 bar. It made its own bubbles."
      },
      "data_ref": "lab",
      "photos": []
    },
    {
      "id": "labels",
      "title": {
        "it": "Le etichette",
        "en": "The labels"
      },
      "date": "2026-12-23",
      "time": "09:33–13:05",
      "text": {
        "it": "Le etichette sono arrivate il 21: fogli arrotolati, da tagliare. Il 22 li ho tagliati. Il 23 ho etichettato a mano, una bottiglia alla volta.",
        "en": "The labels arrived on the 21st: rolled-up sheets, still to be cut. On the 22nd I cut them. On the 23rd I labelled by hand, one bottle at a time."
      },
      "photos": [
        "20261221_191841",
        "20261222_094445",
        "20261223_093353",
        "20261223_093857",
        "20261223_130538"
      ]
    }
  ],
  "fermentation": {
    "unit_temp": "°C",
    "unit_sugar": "°Babo",
    "babo_explainer": {
      "it": "Babo: misura gli zuccheri nel mosto. Scende mentre i lieviti li trasformano in alcol. Con l'alcol presente la lettura diventa meno affidabile.",
      "en": "Babo: measures sugar in the juice. It drops as yeast turns sugar into alcohol. Once there's alcohol, the reading gets less reliable."
    },
    "days": [
      {
        "day": 1,
        "date": "2026-09-20",
        "temp": 18,
        "babo": 19,
        "tasted": true,
        "note": {
          "it": "Foglia di tè, mela, pesca. Troppo verde.",
          "en": "Tea leaf, apple, peach. Too green."
        }
      },
      {
        "day": 2,
        "date": "2026-09-21",
        "temp": 21,
        "babo": 18,
        "tasted": true,
        "note": {
          "it": "Simile a ieri: foglia di tè, mela, pesca, ancora troppo verde.",
          "en": "Similar to yesterday: tea leaf, apple, peach, still too green."
        }
      },
      {
        "day": 3,
        "date": "2026-09-22",
        "temp": 22,
        "babo": 17,
        "tasted": true,
        "note": {
          "it": "Mela, pesca, albicocca. Buonissimo.",
          "en": "Apple, peach, apricot. Really good."
        }
      },
      {
        "day": 4,
        "date": "2026-09-23",
        "temp": 24,
        "babo": 14,
        "tasted": true,
        "note": {
          "it": "Mela. Meno fresco di ieri, più complesso e aromatico. Ancora dolce, ma ben bilanciato da un alcol leggerissimo. Buonissimo: in bocca forse meglio di ieri, al naso peggio.",
          "en": "Apple. Less fresh than yesterday, more complex and aromatic. Still sweet, but well balanced by a very light alcohol. Really good: maybe better than yesterday in the mouth, worse on the nose."
        }
      },
      {
        "day": 5,
        "date": "2026-09-24",
        "temp": 23,
        "babo": 11,
        "tasted": true,
        "note": {
          "it": "Mela, pera e albicocca, ma meno di ieri. Ora è più complesso: l'alcol si sente bene, con una leggera nota agrumata e amara. Dolce di canditi. Gelso? In bocca molto buono e interessante: oggi fa salivare molto di più, torna un po' la foglia di tè, è fresco e si sente di più l'amarognolo dell'alcol. Forse il primo giorno in cui assomiglia a un vino e non solo a un succo.",
          "en": "Apple, pear and apricot, but less than yesterday. It's more complex now: the alcohol comes through clearly, with a light bitter citrus note. Candied sweetness. Mulberry? Very good and interesting in the mouth: today it makes you salivate much more, the tea leaf comes back a little, it's fresh, and the slightly bitter alcohol shows more. Maybe the first day it resembles wine and not just juice."
        }
      },
      {
        "day": 6,
        "date": "2026-09-25",
        "temp": 22,
        "babo": 8,
        "tasted": true,
        "note": {
          "it": "Oggi il naso è improvvisamente timido: verde acerbo, foglia di tè. La frutta è sparita quasi del tutto, ne resta pochissima, e non c'è più il profumo dolce di canditi. In bocca va bene: anche qui meno d'impatto, ma la frutta torna, soprattutto la pesca. Buono, sempre più vino e meno succo; l'alcol ha un ruolo chiave nell'equilibrio.",
          "en": "The nose is suddenly shy today: unripe green, tea leaf. The fruit has almost completely gone, just a trace left, and the sweet candied smell is gone. Fine in the mouth: less impact here too, but the fruit comes back, especially peach. Good, more and more wine and less juice; the alcohol plays a key role in the balance."
        }
      },
      {
        "day": 7,
        "date": "2026-09-26",
        "temp": 23,
        "babo": 6,
        "tasted": true,
        "note": {
          "it": "Oggi il naso si è riaperto: sono tornate la frutta e la nota di canditi, insieme a una parte fresca e balsamica. Buono in bocca: anche qui è tornato tutto, e l'alcol si sente di più.",
          "en": "The nose has opened up again today: the fruit and the candied note are back, together with something fresh and balsamic. Good in the mouth: everything is back here too, and the alcohol shows more."
        }
      },
      {
        "day": 8,
        "date": "2026-09-27",
        "temp": 23,
        "babo": 4,
        "tasted": false,
        "note": {
          "it": "Più spumoso e frizzante del solito; all'olfatto sembrava simile a ieri.",
          "en": "Foamier and fizzier than usual; it smelled much like yesterday."
        }
      },
      {
        "day": 9,
        "date": "2026-09-28",
        "temp": 23,
        "babo": 2,
        "tasted": true,
        "note": {
          "it": "Molto buono, pronto per l'imbottigliamento.",
          "en": "Very good, ready for bottling."
        }
      },
      {
        "day": 10,
        "temp": 22,
        "babo": 1,
        "tasted": true,
        "date": "2026-09-29",
        "note": {
          "it": "Imbottigliato d'urgenza: all'assaggio sembrava che gli zuccheri fossero spariti, secchissimo. Forse quell'1 di Babo era l'alcol che ingannava il mostimetro? In più la temperatura stava ricominciando a scendere.",
          "en": "Bottled in a hurry: on tasting it seemed the sugar had gone, bone dry. Maybe that 1 Babo was the alcohol fooling the hydrometer? On top of that, the temperature was starting to drop again."
        }
      }
    ]
  },
  "lab": {
    "lab": "Ampelidea, Casteggio (PV)",
    "date": "2026-12-02",
    "report": "584",
    "values": [
      {
        "key": "abv",
        "label": {
          "it": "Alcol",
          "en": "Alcohol"
        },
        "value": 11.99,
        "unit": "% vol"
      },
      {
        "key": "rs",
        "label": {
          "it": "Zuccheri residui",
          "en": "Residual sugar"
        },
        "value": 1.7,
        "unit": "g/L"
      },
      {
        "key": "ta",
        "label": {
          "it": "Acidità totale",
          "en": "Total acidity"
        },
        "value": 6.3,
        "unit": "g/L"
      },
      {
        "key": "va",
        "label": {
          "it": "Acidità volatile",
          "en": "Volatile acidity"
        },
        "value": 0.37,
        "unit": "g/L"
      },
      {
        "key": "ph",
        "label": {
          "it": "pH",
          "en": "pH"
        },
        "value": 3.07,
        "unit": ""
      },
      {
        "key": "pressure",
        "label": {
          "it": "Pressione a 20 °C",
          "en": "Pressure at 20 °C"
        },
        "value": 2.5,
        "unit": "bar"
      }
    ],
    "excluded": {
      "alcohol_total": "11.52 reported but inconsistent with 11.99 + 0.10; ask lab before use",
      "verdict": "lab's verbal verdict deliberately not shown"
    }
  },
  "photos": {
    "20260916_162759": {
      "dt": "2026-09-16T16:27",
      "alt": {
        "it": "Cassette d'uva nel magazzino",
        "en": "Crates of grapes in the warehouse"
      }
    },
    "20260917_100638": {
      "dt": "2026-09-17T10:06",
      "alt": {
        "it": "La vigna e le colline",
        "en": "The vineyard and the hills"
      }
    },
    "20260917_123034": {
      "dt": "2026-09-17T12:30",
      "alt": {
        "it": "Pressa a polmone, vaschetta vuota",
        "en": "Pneumatic press, empty tray"
      }
    },
    "20260917_123233": {
      "dt": "2026-09-17T12:32",
      "alt": {
        "it": "Dentro la pressa",
        "en": "Inside the press"
      }
    },
    "20260917_123254": {
      "dt": "2026-09-17T12:32",
      "alt": {
        "it": "Manometro della pressa",
        "en": "Press pressure gauge"
      }
    },
    "20260917_140601": {
      "dt": "2026-09-17T14:06",
      "alt": {
        "it": "Mosto che entra in vasca",
        "en": "Juice going into the tank"
      }
    },
    "20260917_140609": {
      "dt": "2026-09-17T14:06",
      "alt": {
        "it": "Mosto nella vaschetta della pressa",
        "en": "Juice in the press tray"
      }
    },
    "20260917_150214": {
      "dt": "2026-09-17T15:02",
      "alt": {
        "it": "Primo bicchiere di mosto tra le vasche",
        "en": "First glass of juice among the tanks"
      }
    },
    "20260917_150218": {
      "dt": "2026-09-17T15:02",
      "alt": {
        "it": "Mosto controluce sulla porta",
        "en": "Juice against the light at the door"
      }
    },
    "20260918_094200": {
      "dt": "2026-09-18T09:42",
      "alt": {
        "it": "Mostimetro e secchio di mosto",
        "en": "Hydrometer and bucket of juice"
      }
    },
    "20260918_094210": {
      "dt": "2026-09-18T09:42",
      "alt": {
        "it": "Mosto che esce dalla vasca",
        "en": "Juice coming out of the tank"
      }
    },
    "20260918_094312": {
      "dt": "2026-09-18T09:43",
      "alt": {
        "it": "Mosto pulito nel bicchiere",
        "en": "Clean juice in the glass"
      }
    },
    "20260918_100239": {
      "dt": "2026-09-18T10:02",
      "alt": {
        "it": "Secchi: mosto pulito e fondo",
        "en": "Buckets: clean juice and sediment"
      }
    },
    "20260918_180637": {
      "dt": "2026-09-18T18:06",
      "alt": {
        "it": "Il fondo torbido",
        "en": "The cloudy sediment"
      }
    },
    "20260919_112430": {
      "dt": "2026-09-19T11:24",
      "alt": {
        "it": "Dentro la vasca d'acciaio",
        "en": "Inside the steel tank"
      }
    },
    "20260919_172817": {
      "dt": "2026-09-19T17:28",
      "alt": {
        "it": "Mostimetro sulla botte",
        "en": "Hydrometer on the barrel"
      }
    },
    "20260929_153729": {
      "dt": "2026-09-29T15:37",
      "alt": {
        "it": "Bottiglie riempite in cassetta",
        "en": "Filled bottles in a crate"
      }
    },
    "20260929_153734": {
      "dt": "2026-09-29T15:37",
      "alt": {
        "it": "Colli di bottiglia con la schiuma",
        "en": "Bottle necks with foam"
      }
    },
    "20260929_160308": {
      "dt": "2026-09-29T16:03",
      "alt": {
        "it": "Tappi a corona e bottiglie piene",
        "en": "Crown caps and full bottles"
      }
    },
    "20260929_181537": {
      "dt": "2026-09-29T18:15",
      "alt": {
        "it": "Una bottiglia contro le colline",
        "en": "A bottle against the hills"
      }
    },
    "20261001_125526": {
      "dt": "2026-10-01T12:55",
      "alt": {
        "it": "Bottiglia controluce",
        "en": "Bottle against the light"
      }
    },
    "20261003_152725": {
      "dt": "2026-10-03T15:27",
      "alt": {
        "it": "Le bottiglie nella gabbia",
        "en": "Bottles in the cage"
      }
    },
    "20261003_152758": {
      "dt": "2026-10-03T15:27",
      "alt": {
        "it": "Bottiglia girata, fecce in movimento",
        "en": "Bottle turned, lees moving"
      }
    },
    "20261003_152846": {
      "dt": "2026-10-03T15:28",
      "alt": {
        "it": "Bottiglia capovolta",
        "en": "Bottle upside down"
      }
    },
    "20261005_155222": {
      "dt": "2026-10-05T15:52",
      "alt": {
        "it": "Bottiglia capovolta",
        "en": "Bottle upside down"
      }
    },
    "20261005_155226": {
      "dt": "2026-10-05T15:52",
      "alt": {
        "it": "Bottiglia capovolta, fecce",
        "en": "Bottle upside down, lees"
      }
    },
    "20261005_155237": {
      "dt": "2026-10-05T15:52",
      "alt": {
        "it": "La gabbia dall'alto",
        "en": "The cage from above"
      }
    },
    "20261221_191841": {
      "dt": "2026-12-21T19:18",
      "alt": {
        "it": "I fogli arrotolati",
        "en": "The rolled-up sheets"
      }
    },
    "20261222_094445": {
      "dt": "2026-12-22T09:44",
      "alt": {
        "it": "Il taglio dei fogli",
        "en": "Cutting the sheets"
      }
    },
    "20261223_093353": {
      "dt": "2026-12-23T09:33",
      "alt": {
        "it": "L'etichetta, prima di metterla",
        "en": "The label, before it goes on"
      }
    },
    "20261223_093857": {
      "dt": "2026-12-23T09:38",
      "alt": {
        "it": "Bottiglie etichettate, nella scatola",
        "en": "Labelled bottles, in the box"
      }
    },
    "20261223_130538": {
      "dt": "2026-12-23T13:05",
      "alt": {
        "it": "Etichettate a sinistra, da etichettare nella gabbia",
        "en": "Labelled on the left, still to label in the cage"
      }
    }
  }
};
