// Page numbers correspond to the printed folios, not PDF viewer positions.
const applied = 'M. Gurbanow · Amaly himiýa (2010)'
const resources =
  'M. Geldinyýazow · Türkmenistanyň tebigy baýlyklary we olary gaýtadan işlemek (2010)'
const urea = {
  feed: 'Tebigy gaz, suw bugy we howa',
  steps: [
    [
      'Wodorod we azot',
      'Tebigy gazdaky metan suw bugy bilen täsirleşýär. Alnan garyndydan wodorod, howadan bolsa azot alynýar.',
    ],
    [
      'Ammiagyň sintezi',
      'Azot bilen wodorod katalizatoryň gatnaşmagynda birleşýär. Emele gelen ammiak sowadylyp, galan gazlardan bölünýär.',
      'N₂ + 3H₂ ⇌ 2NH₃',
    ],
    [
      'Karbamidiň emele gelmegi',
      'Ammiak kömürturşy gazy bilen birleşip, ilki ammoniý karbamatyny emele getirýär. Ondan suw aýrylanda karbamid alynýar.',
      '2NH₃ + CO₂ ⇌ CO(NH₂)₂ + H₂O',
    ],
    [
      'Dänelemek',
      'Erginiň suwy bugardylyp, karbamid goýaldylýar. Soňra ol däne görnüşine getirilýär we sowadylýar.',
    ],
  ],
  books: [
    [applied, '152–157', 'Azot-wodorod garyndysy we ammiagyň sintezi'],
    [resources, '35–36', 'Tejen zawody we karbamidiň çig maly'],
  ],
}
const refinery = {
  feed: 'Çig nebit',
  steps: [
    [
      'Arassalamak',
      'Nebitden suw, duzlar we mehaniki garyndylar aýrylýar. Bu işler enjamlary poslamadan goraýar.',
    ],
    [
      'Fraksiýalara bölmek',
      'Gyzdyrylan nebitiň buglary sütünde ýokary galýar. Gaýnama temperaturasy pes bolan maddalar ýokarrakda, agyrlary bolsa aşakda suwuklyga öwrülýär.',
    ],
    [
      'Ýangyç taýýarlamak',
      'Bölünip alnan fraksiýalar arassalanýar. Benzin we dizel ýangyjy üçin gerekli häsiýetleri almak maksady bilen degişli bölekler garyşdyrylýar.',
    ],
  ],
  books: [
    [
      resources,
      '25–31',
      'Nebit fraksiýalary, kreking we ýangyçlaryň ulanylyşy',
    ],
  ],
}
const cement = {
  feed: 'Hek daşy, toýun we gips',
  steps: [
    [
      'Çig maly taýýarlamak',
      'Hek daşy bilen toýun owradylýar. Olar bellenen gatnaşykda garylyp, birmeňzeş un görnüşine getirilýär.',
    ],
    [
      'Klinker almak',
      'Peçde gyzdyrylanda hek daşyndan kömürturşy gazy bölünip çykýar. Kalsiý oksidi beýleki minerallar bilen birleşip, klinker emele getirýär.',
      'CaCO₃ → CaO + CO₂',
    ],
    [
      'Üwemek',
      'Sowadylan klinker az mukdarda gips bilen üwelýär. Gips sementiň suw bilen garylanda örän çalt tutluşmagynyň öňüni alýar.',
    ],
  ],
  books: [
    [
      resources,
      '31–33',
      'Kelete zawodynyň mysalynda sementiň çig maly we hekiň alnyşy',
    ],
  ],
  link: 'https://www.cement.org/cement-concrete/how-cement-is-made/',
}
const flour = {
  feed: 'Bugdaý dänesi',
  steps: [
    [
      'Arassalamak',
      'Elekler, howa akymy we magnitler bugdaýdan daşjagazlary, saman bölejiklerini we metal galyndylaryny aýyrýar.',
    ],
    [
      'Çyglandyrmak',
      'Dänä az mukdarda suw berlip, ol belli bir wagt saklanýar. Gabygy maýyşgak bolýar we dänäniň içki böleginden aňsat aýrylýar.',
    ],
    [
      'Üwemek we elemek',
      'Waljagazlar dänäni ýuwaş-ýuwaşdan owradýar. Her tapgyrda un elenýär. Iri bölekler gaýtadan üwelýär, gabykdan bolsa kepek alynýar.',
    ],
  ],
  link: 'https://www.ukflourmillers.org/flour-milling/the-milling-process',
}
const power = {
  feed: 'Tebigy gaz we howa',
  steps: [
    [
      'Howany gysmak',
      'Kompressor howany sorup alyp, onuň basyşyny ýokarlandyrýar.',
    ],
    [
      'Turbinany aýlamak',
      'Ýanyş kamerasynda tebigy gaz gysylan howa bilen ýanýar. Gyzgyn gazlar giňelip, turbinanyň pilçelerini herekete getirýär.',
    ],
    [
      'Elektrik energiýasyny almak',
      'Turbina generatoryň rotoryny aýlaýar. Generator bu aýlaw hereketini elektrik energiýasyna öwürýär.',
    ],
  ],
  link: 'https://www.energy.gov/hgeo/how-gas-turbine-power-plants-work',
}
const gas = {
  feed: 'Ýatakdan alynýan tebigy gaz',
  steps: [
    [
      'Ilkinji bölüniş',
      'Separator gaz akymyndaky suwuk damjalary we kondensaty bölüp aýyrýar. Süzgüçler gaty bölejikleri saklaýar.',
    ],
    [
      'Arassalamak we guratmak',
      'Gazyň düzümine baglylykda kükürtli wodorod we kömürturşy gazy aýrylýar. Suw bugunyň azaldylmagy geçirijide dykyn döremeginiň öňüni alýar.',
    ],
    [
      'Geçirijä bermek',
      'Gazyň hili barlanýar. Zerur bolan ýagdaýynda kompressor basyşy ýokarlandyrýar we gaz magistral geçirijä berilýär.',
    ],
  ],
  link: 'https://www.eia.gov/energyexplained/natural-gas/',
}
const cotton = {
  feed: 'Pagta süýümi',
  steps: [
    [
      'Arassalamak we daramak',
      'Dykyzlanan pagta süýümleri açylýar we galyndylardan arassalanýar. Darakly maşyn süýümleri lenta görnüşine getirýär.',
    ],
    [
      'Süýümleri deňlemek',
      'Birnäçe lenta birleşdirilip süýndürilýär. Süýümler bir ugra gönükdirilýär we lentanyň ýogynlygy deňleşdirilýär.',
    ],
    [
      'Egirmek',
      'Inçeldilen süýüm dessesi tow berlip berkidilýär. Taýýar ýüplük bobinalara saralýar.',
    ],
  ],
  link: 'https://cottonworks.com/learning-hub/yarn-manufacturing/fiber-preparation-for-spinning/',
}
export function bookUrl(book, pages) {
  const author = book === applied ? 'gurbanow' : 'geldinyyazow'
  return './books/' + author + '-' + pages.replace('–', '-') + '.pdf'
}
export const technology = {
  garabogaz: {
    ...urea,
    note: 'Garabogazda karbamid iri däneler görnüşinde taýýarlanýar. Deňiz arkaly iberilýän önüm ýörite ýükleýiş desgasyndan gämilere geçirilýär.',
  },
  tejen: {
    ...urea,
    note: 'M. Gurbanow 2010-njy ýylda Tejende karbamid zawodynyň eýýäm işe girizilendigini belleýär. Döküniň düzümindäki azot ösümlikleriň ösmegi üçin zerurdyr.',
    books: [
      ...urea.books,
      [applied, '205', 'Tejende we Maryda azotly dökünleriň önümçiligi'],
    ],
  },
  maryurea: {
    ...urea,
    note: 'Maryda ammiak öndürýän, karbamidi sintezleýän we ony däneleýän bölümler bir önümçilik zynjyryny emele getirýär.',
  },
  turkmenbashy: {
    ...refinery,
    steps: [
      ...refinery.steps.slice(0, 2),
      [
        'Kreking',
        'Agyr uglewodorodlaryň uzyn molekulalary kiçi molekulalara bölünýär. Şeýlelikde, ýeňil ýangyç fraksiýalarynyň çykymy artýar.',
      ],
      refinery.steps[2],
    ],
    note: 'Benzin bilen kerosin bir çig maldan alynýar. Olaryň düzümindäki uglewodorodlaryň gaýnama aralyklary tapawutlanýar.',
  },
  seydi: {
    ...refinery,
    note: 'Seýdide ýeňil ýangyçlar bilen birlikde ýol bitumy hem öndürilýär. Bitum asfaltda daş bölejiklerini birleşdirýär.',
  },
  balkan: {
    ...cement,
    note: 'Balkan welaýatynda sement üçin zerur bolan hek daşy, toýun, kwars çägesi, gips we demir magdany gazylyp alynýar.',
  },
  baherden: {
    ...cement,
    note: 'Bäherden zawodynyň 2024-nji ýylda açylan ikinji tapgyrynyň özbaşdak taslama kuwwaty ýylda bir million tonna sementdir.',
  },
  lebap: {
    ...cement,
    note: 'Lebapda portlandsement, sulfatlara çydamly sement we guýulary berkitmek üçin niýetlenen sement öndürilýär.',
  },
  sarp: {
    ...flour,
    note: 'Sarp obasyndaky degirmen toplumy bir gije-gündizde 200 tonna däne üwäp bilýär. Aýrylan kepek mal iými hökmünde peýdalanylýar.',
  },
  turkmenabat: {
    ...flour,
    note: 'Galla ammarynyň sygymy bilen degirmeniň ýyllyk önümçiligi dürli görkezijilerdir. Türkmenabatda bir wagtda 100 müň tonna çenli galla saklap bolýar.',
  },
  dashoguz: {
    ...power,
    note: 'Stansiýada iki gaz turbina desgasy bar. Elektrik energiýasynyň bir bölegi ýurduň bitewi energiýa ulgamyna berilýär.',
  },
  marypower: {
    ...power,
    feed: 'Tebigy gaz, howa we suw',
    steps: [
      ...power.steps,
      [
        'Bugdan goşmaça energiýa almak',
        'Gaz turbinasyndan çykýan gyzgyn gazlar gazanda suwy buga öwürýär. Bug ikinji turbinany aýlaýar. Sowadylan bug ýene-de suwa öwrülip, gazana gaýdýar.',
      ],
    ],
    note: 'Şol bir ýangyçdan iki tapgyrda elektrik energiýasy alynýandygy üçin bu usula utgaşykly dolanyşyk diýilýär.',
  },
  derweze: {
    ...gas,
    note: 'Merkezi Garagumda gaz bilen bilelikde kondensat hem alynýar. Kondensat basyş ýa-da temperatura peselende suwuklyga öwrülýän uglewodorodlaryň garyndysydyr.',
    books: [[resources, '17–18', 'Merkezi Garagumyň gaz ýataklary']],
  },
  galkynysh: {
    ...gas,
    note: 'Galkynyşda gaz arassalananda bölünip çykýan kükürtli birleşmelerden kükürt alynýar. Toplumda ony dänelemek we gaplamak üçin aýratyn bölüm bar.',
  },
  yarn: {
    ...cotton,
    note: 'Daşoguz fabrigi halkaly egirme usulynda «Ring» ýüplügini öndürýär. Süýümlere berilýän tow ýüplügiň berkligine täsir edýär.',
  },
  babadayhan: {
    ...cotton,
    steps: [
      ...cotton.steps,
      [
        'Dokamak we boýamak',
        'Dokma stanogy uzaboýuna we keseligine geçirilen ýüplükleri çatyşdyryp mata emele getirýär. Mata boýalýar we timarlanýar.',
      ],
      [
        'Biçmek we tikmek',
        'Mata ülňi boýunça kesilýär. Bölekler tikilip, taýýar önümiň hili barlanýar.',
      ],
    ],
    note: 'Babadaýhan toplumynda ýylda 5 müň tonna inçe süýümli pagtany gaýtadan işlemek göz öňünde tutulýar.',
  },
  gyyanly: {
    feed: 'Tebigy gazyň düzümindäki etan, propan we beýleki uglewodorodlar',
    steps: [
      [
        'Gazy bölmek',
        'Gaz arassalanýar we guradylýar. Garyndydan etan, propan, butan we pentan bölünip alynýar.',
      ],
      [
        'Kreking',
        'Uglewodorodlar gyzdyrylanda olaryň molekulalary dargaýar. Alnan garyndydan etilen bilen propilen bölünip alynýar.',
      ],
      [
        'Polimerleşdirmek',
        'Etileniň molekulalary biri-birine birigip, polietileniň uzyn zynjyryny emele getirýär. Propilenden bolsa aýratyn liniýada polipropilen alynýar.',
        'n CH₂=CH₂ → (–CH₂–CH₂–)ₙ',
      ],
      [
        'Dänelemek',
        'Polimer sowadylyp, ownuk dänelere bölünýär. Bu däneler plastmassa önümlerini öndürýän kärhanalara çig mal bolýar.',
      ],
    ],
    note: 'Polietileniň zynjyrlary näçe az şahalanýan bolsa, olar şonça-da dykyz ýerleşip bilýär. Bu gurluş materialyň dykyzlygyna täsir edýär.',
    books: [[resources, '61–66', 'Polimerleriň gurluşy we häsiýetleri']],
  },
  garlyk: {
    feed: 'Kaliý duzlaryny saklaýan ýerasty magdan',
    steps: [
      [
        'Magdany çykarmak',
        'Ýerasty şahtalarda kaliý duzly gatlakdan magdan gazylyp alynýar we baýlaşdyryş bölümine iberilýär.',
      ],
      [
        'Baýlaşdyrmak',
        'Magdan owradylýar. Kaliý hloridi beýleki duzlardan we eremeýän garyndylardan bölünip, onuň önümdäki paýy artdyrylýar.',
      ],
      [
        'Önümi taýýarlamak',
        'Kaliý hloridi ownuk däneli ýa-da granulirlenen görnüşde taýýarlanýar we ammara geçirilýär.',
      ],
    ],
    note: 'Gurbanowyň kitabynda silwinitden KCl almagyň bir usuly düşündirilýär. Duz gyzgyn ergine geçirilýär, ergin durulanyp sowadylanda kristallar emele gelýär. Bu usul okuw mysaly hökmünde görkezilýär.',
    books: [
      [
        applied,
        '189–195',
        'Silwinitden kaliý hloridiniň alnyşy, 19.1 we 19.2-nji suratlar',
      ],
      [
        resources,
        '51–52',
        'Silwin mineraly we Garlyk ýatagynyň 2010-njy ýyldaky taslamasy',
      ],
    ],
  },
  bereket: {
    feed: 'Ýod we lukmançylyk pagtasy',
    steps: [
      [
        'Çig maly barlamak',
        'Ýoduň hem-de pagta süýüminiň hili barlanýar. Pagta arassalanyp, önüm üçin gerek bolan görnüşe getirilýär.',
      ],
      [
        'Önümi taýýarlamak',
        'Taýajygyň ujuna pagta berkidilýär. Ýodly galamyň içindäki siňdiriji bölek ergini onuň ujuna geçirýär.',
      ],
      [
        'Gaplamak',
        'Taýýar önümleriň bitewiligi barlanýar. Olaryň guramagynyň we hapalanmagynyň öňüni almak üçin önümler gaplanýar.',
      ],
    ],
    note: 'Ýod nireden gelýär? Balkan welaýatynyň ýerasty duzly suwlarynda ýoduň birleşmeleri bar. Kitapda bu suwlar ýod almagyň tebigy çeşmesi hökmünde düşündirilýär.',
    books: [[resources, '43–45', 'Ýod-bromly suwlar we ýoduň häsiýetleri']],
  },
}
