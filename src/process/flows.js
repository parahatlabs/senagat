// Each stage owns an ordered sequence of equipment. Optional text and reaction
// describe the selected unit. Other units inherit the corresponding lesson.
const ammonia = {
  title: 'Ammiagyň öndürilişi',
  legend: [
    ['CH₄', 'Metan'],
    ['H₂O', 'Suw'],
    ['CO', 'Uglerod monooksidi'],
    ['CO₂', 'Kömürturşy gazy'],
    ['H₂', 'Wodorod'],
    ['N₂', 'Azot'],
    ['NH₃', 'Ammiak'],
  ],
  recycle: true,
  phases: [
    [
      'Gaz garyndysyny almak',
      [
        [
          'furnace',
          'Turbaly peç',
          'Kükürtli birleşmelerden arassalanan tebigy gaz suw bugy bilen garylýar. Pejiň turbalarynda katalizatoryň gatnaşmagynda metandan wodorod we uglerod monooksidi alynýar.',
          'CH₄ + H₂O ⇌ CO + 3H₂',
        ],
        [
          'reformer',
          'Ikinji reaktor',
          'Howa goşulanda kislorod gazyň bir bölegini ýakýar. Bölünip çykýan ýylylyk galan metanyň öwrülmegine kömek edýär. Howadaky azot garyndyda galýar.',
        ],
        [
          'shift',
          'CO konwertory',
          'Uglerod monooksidi suw bugy bilen täsirleşip, goşmaça wodorody we kömürturşy gazyny emele getirýär.',
          'CO + H₂O ⇌ CO₂ + H₂',
        ],
      ],
    ],
    [
      'Arassalamak',
      [
        [
          'absorber',
          'CO₂ absorberi',
          'Sütünde gaz siňdiriji ergin bilen galtaşýar. Ergin kömürturşy gazyny siňdirýär. Soňra bölünip alnan CO₂ karbamid önümçiliginde ulanylyp bilner.',
        ],
        [
          'methanator',
          'Metanator',
          'Galan az mukdardaky CO we CO₂ wodorod bilen täsirleşip, metana we suwa öwrülýär. Bu ammiak sinteziniň katalizatoryny goraýar.',
          'CO + 3H₂ → CH₄ + H₂O',
        ],
      ],
    ],
    [
      'Ammiagyň sintezi',
      [
        [
          'compressor',
          'Kompressor',
          'Suwdan arassalanan azot-wodorod garyndysynyň basyşy ýokarlandyrylýar. Sintez üçin bir mol azoda üç mol wodorod gerek.',
        ],
        [
          'reactor',
          'Sintez sütüni',
          'Azot we wodorod katalizator gatlaklaryndan geçende olaryň bir bölegi ammiaga öwrülýär. Reaksiýada ýylylyk bölünip çykýar.',
          'N₂ + 3H₂ ⇌ 2NH₃',
        ],
        [
          'cooler',
          'Kondensator',
          'Reaktordan çykýan gaz garyndysy sowadylýar. Ammiagyň esasy bölegi suwuklyga öwrülýär, azot bilen wodorod bolsa gaz görnüşinde galýar.',
        ],
        [
          'separator',
          'Separator',
          'Suwuk ammiak gabyň aşagynda ýygnanýar. Reaksiýa girmedik gazlaryň köp bölegi ýokarky geçiriji arkaly sintez bölümine gaýtarylýar.',
        ],
        [
          'tank',
          'Ammiak gaby',
          'Suwuk ammiak saklaýyş gabyna ýa-da indiki önümçilik tapgyryna iberilýär. Karbamidiň sintezinde ol kömürturşy gazy bilen täsirleşýär.',
        ],
      ],
    ],
  ],
}
const urea = {
  title: 'Karbamidiň öndürilişi',
  legend: [
    ['NH₃', 'Ammiak'],
    ['CO₂', 'Kömürturşy gazy'],
    ['H₂O', 'Suw'],
    ['CO(NH₂)₂', 'Karbamid'],
  ],
  phases: [
    [
      'Çig mal',
      [
        [
          'tank',
          'Ammiak gaby',
          'Öňki tapgyrda alnan suwuk ammiak sintez bölümine berilýär.',
        ],
        [
          'mix',
          'Garyjy',
          'Ammiak bilen kömürturşy gazy birleşip, aralyk önüm bolan ammoniý karbamatyny emele getirýär.',
          '2NH₃ + CO₂ ⇌ NH₂COONH₄',
        ],
      ],
    ],
    [
      'Sintez we goýaltmak',
      [
        [
          'vessel',
          'Sintez reaktory',
          'Ammoniý karbamatyndan suw aýrylanda karbamid emele gelýär.',
          'NH₂COONH₄ ⇌ CO(NH₂)₂ + H₂O',
        ],
        [
          'separator',
          'Bölüji',
          'Reaksiýa girmedik maddalar karbamid ergininden bölünip, gaýtadan ulanylýar.',
        ],
        [
          'evaporator',
          'Bugardyjy',
          'Suwuň bir bölegi bugardylyp, ergin goýaldylýar.',
        ],
      ],
    ],
    [
      'Dänelemek we gaplamak',
      [
        [
          'granulator',
          'Däneleýji',
          'Goýaldylan karbamid ownuk dänelere öwrülýär.',
        ],
        ['screen', 'Elek', 'Sowadylan däneler ölçegi boýunça saýlanýar.'],
        [
          'bag',
          'Taýýar önüm',
          'Saýlanan däneler gaplanýar ýa-da köpçülikleýin daşamak üçin ammara iberilýär.',
        ],
      ],
    ],
  ],
}
const cement = {
  title: 'Sementiň öndürilişi',
  phases: [
    [
      'Çig mal',
      [
        ['crusher', 'Owradyjy', 'Hek daşy we toýun kiçi böleklere owradylýar.'],
        [
          'mill',
          'Çig mal degirmeni',
          'Owradylan maddalar bellenen gatnaşykda garylyp, inçe un görnüşine çenli üwelýär.',
        ],
      ],
    ],
    [
      'Klinker almak',
      [
        ['kiln', 'Aýlanýan peç'],
        [
          'grate',
          'Klinker sowadyjy',
          'Peçden çykan gyzgyn klinker howa bilen sowadylýar.',
        ],
      ],
    ],
    [
      'Sement öndürmek',
      [
        ['mill', 'Sement degirmeni'],
        [
          'silo',
          'Silos',
          'Taýýar sement çygdan goralýan siloslarda saklanýar.',
        ],
        [
          'bag',
          'Gaplaýjy',
          'Sement haltalara gaplanýar ýa-da ýörite ulaglara ýüklenýär.',
        ],
      ],
    ],
  ],
}
const flour = {
  title: 'Bugdaýdan un almak',
  phases: [
    [
      'Arassalamak',
      [
        [
          'silo',
          'Galla ammary',
          'Kabul edilen bugdaý üwelmezinden öň aýratyn siloslarda saklanýar.',
        ],
        ['screen', 'Arassalaýjy elek'],
      ],
    ],
    [
      'Çyglandyrmak',
      [
        ['spray', 'Çyglandyryjy', 'Bugdaýyň üstüne az mukdarda suw pürkülýär.'],
        [
          'silo',
          'Saklaýyş gaby',
          'Däne belli bir wagt saklananda çyg onuň içine siňýär. Bu gabygyň aýrylmagyny ýeňilleşdirýär.',
        ],
      ],
    ],
    [
      'Üwemek we elemek',
      [
        [
          'roller',
          'Waljagazlar',
          'Aýlanýan waljagazlaryň arasyndan geçýän däne ownadylýar.',
        ],
        [
          'screen',
          'Un elegi',
          'Elek uny kepekden we iri bölejiklerden aýyrýar. Iri bölekler gaýtadan üwelýär.',
        ],
        ['bag', 'Un haltasy', 'Elenen un agramy boýunça ölçenip gaplanýar.'],
      ],
    ],
  ],
}
const gas = {
  pipes: true,
  title: 'Tebigy gazy taýýarlamak',
  phases: [
    [
      'Ilkinji bölüniş',
      [
        [
          'well',
          'Gaz guýusy',
          'Ýatakdan alnan gaz ilkinji arassalaýyş bölümine iberilýär.',
        ],
        ['separator', 'Separator'],
      ],
    ],
    [
      'Arassalamak',
      [
        ['absorber', 'Absorber'],
        [
          'methanator',
          'Guradyjy',
          'Suw bugy aýrylanda gaz geçirijisinde suwuklygyň we gidratlaryň emele gelmek ähtimallygy azalýar.',
        ],
      ],
    ],
    [
      'Daşamak',
      [
        [
          'compressor',
          'Kompressor',
          'Kompressor gazyň basyşyny ýokarlandyryp, onuň uzak aralyga geçirilmegine kömek edýär.',
        ],
        [
          'pipeline',
          'Gaz geçiriji',
          'Taýýar gaz magistral geçiriji arkaly paýlaýyş ulgamyna ýetirilýär.',
        ],
      ],
    ],
  ],
}
function refinery(cracking) {
  return {
    title: 'Nebiti gaýtadan işlemek',
    phases: [
      [
        'Arassalamak',
        [
          [
            'tank',
            'Çig nebit',
            'Zawoda gelen çig nebit kabul ediş gabynda ýygnanýar.',
          ],
          ['separator', 'Duz aýryjy'],
        ],
      ],
      [
        'Fraksiýalara bölmek',
        [
          [
            'furnace',
            'Gyzdyryjy peç',
            'Arassalanan nebit gyzdyrylýar. Onuň bir bölegi buga öwrülýär.',
          ],
          ['column', 'Distillýasiýa sütüni'],
        ],
      ],
      ...(cracking ? [['Kreking', [['reactor', 'Reaktor']]]] : []),
      [
        'Ýangyç almak',
        [
          ['mix', 'Garyjy'],
          [
            'tank',
            'Önüm gaby',
            'Her görnüşli taýýar nebit önümi aýratyn gapda saklanýar.',
          ],
        ],
      ],
    ],
  }
}
function power(combined) {
  return {
    title: 'Elektrik energiýasynyň öndürilişi',
    phases: [
      ['Gysmak', [['compressor', 'Kompressor']]],
      [
        'Ýangyçdan herekete',
        [
          [
            'burner',
            'Ýanyş kamerasy',
            'Tebigy gaz gysylan howa bilen garylyp ýanýar. Netijede gyzgyn gazlar emele gelýär.',
          ],
          [
            'turbine',
            'Gaz turbinasy',
            'Gyzgyn gazlar giňelip, turbinanyň pilçelerini aýlaýar. Turbinanyň oky generator bilen birikdirilendir.',
          ],
        ],
      ],
      [
        'Elektrik almak',
        [
          ['generator', 'Generator'],
          [
            'pylon',
            'Elektrik ulgamy',
            'Transformator naprýaženiýäni üýtgedýär we elektrik energiýasy geçiriji liniýa berilýär.',
          ],
        ],
      ],
      ...(combined
        ? [
            [
              'Bugdan energiýa',
              [
                [
                  'boiler',
                  'Bug gazany',
                  'Gaz turbinasyndan çykýan gyzgyn gazlaryň ýylylygy suwy buga öwürýär.',
                ],
                [
                  'turbine',
                  'Bug turbinasy',
                  'Bug giňelip, ikinji turbinany aýlaýar. Soňra ol sowadylyp suwa öwrülýär.',
                ],
                [
                  'generator',
                  'Generator',
                  'Bug turbinasynyň hereketi goşmaça elektrik energiýasyny öndürýär.',
                ],
              ],
            ],
          ]
        : []),
    ],
    combined,
  }
}
function cotton(fabric) {
  return {
    title: fabric
      ? 'Pagtadan mata we egin-eşik öndürmek'
      : 'Pagta ýüplüginiň öndürilişi',
    phases: [
      [
        'Daramak',
        [
          [
            'cotton',
            'Pagta süýümi',
            'Dykyzlanan pagta açylýar we süýümler galyndylardan arassalanýar.',
          ],
          [
            'carder',
            'Darakly maşyn',
            'Diş-diş silindrler pagta süýümlerini daraýar. Süýümler lenta görnüşinde ýygnanýar.',
          ],
        ],
      ],
      ['Deňlemek', [['drawing', 'Süýndüriji']]],
      ['Egirmek', [['spool', 'Egiriji maşyn']]],
      ...(fabric
        ? [
            [
              'Dokamak we boýamak',
              [
                [
                  'loom',
                  'Dokma stanogy',
                  'Uzaboýuna we keseligine geçirilen ýüplükler çatyşyp, mata emele getirýär.',
                ],
                [
                  'dye',
                  'Boýag wannasy',
                  'Mata boýag ergininden geçirilýär. Soňra ol ýuwulýar, guradylýar we timarlanýar.',
                ],
              ],
            ],
            ['Tikmek', [['sewing', 'Tikin maşyny']]],
          ]
        : []),
    ],
  }
}
const iodine = {
  title: 'Ýodly önümleri taýýarlamak',
  phases: [
    [
      'Barlag',
      [
        [
          'flask',
          'Ýod ergini',
          'Önümçilige goýberilmezden öň ýod ergininiň hili barlanýar.',
        ],
        ['cotton', 'Pagta', 'Lukmançylyk pagtasy arassalanyp taýýarlanýar.'],
      ],
    ],
    [
      'Taýýarlamak',
      [
        [
          'swab',
          'Ýodly taýajyk',
          'Taýajygyň ujuna arassalanan pagta berkidilýär.',
        ],
        [
          'pen',
          'Ýodly galam',
          'Galamyň içindäki siňdiriji bölek ergini onuň ujuna geçirýär.',
        ],
      ],
    ],
    ['Gaplamak', [['box', 'Gaplanan önüm']]],
  ],
  parallel: true,
}
const potash = {
  title: 'Kaliý dökünleriniň öndürilişi',
  phases: [
    [
      'Magdan çykarmak',
      [
        ['mine', 'Şahta'],
        [
          'cart',
          'Magdan arabasy',
          'Magdan ýer ýüzüne çykarylyp, gaýtadan işlemäge iberilýär.',
        ],
      ],
    ],
    [
      'Baýlaşdyrmak',
      [
        [
          'crusher',
          'Owradyjy',
          'Magdan kiçi böleklere owradylyp, peýdaly mineral däneleri beýleki jynslardan boşadylýar.',
        ],
        ['separator', 'Bölüji'],
      ],
    ],
    [
      'Önümi taýýarlamak',
      [
        [
          'granulator',
          'Däneleýji',
          'Önümiň bir bölegi iri däne görnüşine getirilýär.',
        ],
        ['screen', 'Elek', 'Däneler ululygy boýunça toparlara bölünýär.'],
        ['bag', 'Kaliý hloridi', 'Taýýar kaliý döküni ammara iberilýär.'],
      ],
    ],
  ],
}
const polymer = {
  title: 'Polietileniň we polipropileniň öndürilişi',
  phases: [
    [
      'Gazy bölmek',
      [
        ['absorber', 'Arassalaýjy', 'Tebigy gaz arassalanýar we guradylýar.'],
        [
          'column',
          'Bölüji sütün',
          'Gaz garyndysyndan etan, propan, butan we pentan ýaly uglewodorodlar bölünip alynýar.',
        ],
      ],
    ],
    [
      'Kreking',
      [
        [
          'furnace',
          'Kreking peji',
          'Gyzdyrylanda uglewodorodlaryň molekulalary has kiçi molekulalara dargaýar.',
        ],
        [
          'separator',
          'Bölüji',
          'Garyndydan etilen bilen propilen aýry-aýrylykda bölünip alynýar.',
        ],
      ],
    ],
    ['Polimerleşme', [['vessel', 'Reaktor']]],
    [
      'Dänelemek',
      [
        [
          'granulator',
          'Däneleýji',
          'Polimer sowadylyp, kiçijik dänelere bölünýär.',
        ],
        [
          'bag',
          'Polimer däneleri',
          'Gaplanan däneler plastmassa önümleriniň önümçiliginde çig mal hökmünde ulanylýar.',
        ],
      ],
    ],
  ],
}
export const flows = {
  garabogaz: [ammonia, urea],
  tejen: [ammonia, urea],
  maryurea: [ammonia, urea],
  balkan: [cement],
  baherden: [cement],
  lebap: [cement],
  sarp: [flour],
  turkmenabat: [flour],
  galkynysh: [gas],
  derweze: [gas],
  turkmenbashy: [refinery(true)],
  seydi: [refinery(false)],
  dashoguz: [power(false)],
  marypower: [power(true)],
  yarn: [cotton(false)],
  babadayhan: [cotton(true)],
  bereket: [iodine],
  garlyk: [potash],
  gyyanly: [polymer],
}
