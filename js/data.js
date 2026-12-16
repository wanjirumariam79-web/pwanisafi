// Research leads only: verify contacts, locations and accepted materials before publication.
const initiatives = [
 {
  
  name: 'BAUS Taka Enterprise',
  type: 'Mixed',
  materials: ['Mixed', 'Plastic', 'Medical'],
  en: 'Waste collection, plastic recycling, medical waste management and marine conservation in Mombasa.',
  sw: 'Ukusanyaji wa taka, uchakataji wa plastiki, usimamizi wa taka za kitabibu na uhifadhi wa mazingira ya bahari Mombasa.',
  location: 'Mombasa, Kenya',
  phone: '+254 745 001 001',
  email: 'support@baustaka.co.ke',
  website: 'https://baustaka.co.ke/',
},
{
  name: 'Clean Mombasa CBO',
  type: 'Mixed',
  en: 'Community environmental conservation, cleanups, tree planting and public awareness.',
  sw: 'Uhifadhi wa mazingira, usafi wa jamii, upandaji miti na uhamasishaji wa umma.',
  location: 'Mombasa Trade Center, Nkrumah Road',
  phone: '+254 700 938 721',
  email: 'info@cleanmombasacbo.org',
  website: 'https://www.cleanmombasacbo.org/',
},
{
  name: 'Taka Safi Kenya',
  type: 'Mixed',
  en: 'Waste segregation, collection and environmental education.',
  sw: 'Utenganishaji wa taka, ukusanyaji wa taka na elimu ya mazingira.',
  location: 'Kisauni Road, Mombasa',
  phone: '+254 746 523 745',
  email: 'takasafikenya@outlook.com',
  website: 'https://takasaficom.wordpress.com/',
},
  {
  name: 'Big Ship CBO',
  type: 'Mixed',
  en: 'Community waste management, resource recovery and mangrove restoration.',
  sw: 'Usimamizi wa taka za jamii, urejeshaji wa rasilimali na uhifadhi wa mikoko.',
  location: 'Mikindani, Jomvu, Mombasa',
  phone: '+254 720 040 071',
  email: 'info@bigship.org',
  website: 'https://www.facebook.com/BigshipCBO/',
},
{name: 'pwani youth network',
  type: 'Plastic',
  en: 'Plastic recycling and environmental awareness.',
  sw: 'Uchakataji wa plastiki na uhamasishaji wa mazingira.',
  location: 'Mombasa, Kenya',
  phone: '+254 729 747 5555',
  email: ' pwaniyouthnetwork@gmail.com',
  website: 'https://www.facebook.com/pwaniyouthnetwork/',

}
  
];

const wasteData = [
  [
    'Plastic bottle',
    'Chupa ya plastiki',
    'Recyclable: empty, clean and dry; confirm acceptance with a recycler.',
    'Safisha na kausha; hakikisha mpokeaji anakubali.',
  ],
  [
    'Food scraps',
    'Mabaki ya chakula',
    'Organic: separate; compost suitable scraps where facilities exist.',
    'Tenganisha; tengeneza mboji inapowezekana.',
  ],
  [
    'Cardboard',
    'Kadibodi',
    'Keep clean and dry for recycling.',
    'Iweke safi na kavu kwa uchakataji.',
  ],
  [
    'Battery',
    'Betri',
    'Special handling: keep separate and use an authorised collector.',
    'Tenganisha na peleka kwa mkusanyaji aliyeidhinishwa.',
  ],
  [
    'Broken glass',
    'Kioo kilichovunjika',
    'Avoid direct handling; ask your collector about safe disposal.',
    'Epuka kushika moja kwa moja; uliza mkusanyaji kuhusu utupaji salama.',
  ],
    [
    'Glass bottle',
    'Chupa ya kioo',
    'Empty and rinse. Keep separate and confirm acceptance with a recycler.',
    'Ondoa yaliyomo na suuza. Tenganisha na hakikisha mkusanyaji anaipokea.',
  ],
  [
    'Aluminium can',
    'Kopo la alumini',
    'Empty, clean and dry before taking it to a suitable recycler.',
    'Ondoa yaliyomo, safisha na kausha kabla ya kupeleka kwa mchakatishaji.',
  ],
  [
    'Newspaper',
    'Gazeti',
    'Keep clean and dry. Separate from food and wet waste.',
    'Liweke safi na kavu. Litenganishe na mabaki ya chakula na taka zenye unyevunyevu.',
  ],
  [
    'Fruit peels',
    'Maganda ya matunda',
    'Organic waste: compost where suitable facilities are available.',
    'Taka za kikaboni: tengeneza mboji pale ambapo kuna mazingira yanayofaa.',
  ],
  [
    'Plastic bag',
    'Mfuko wa plastiki',
    'Reuse where safe. Keep away from waterways and confirm recycling options locally.',
    'Tumia tena inapokuwa salama. Weka mbali na njia za maji na thibitisha njia za uchakataji.',
  ],
];
  // TakaSmart - From Waste to Worth

const reuseData = {
  'Plastic bottle': [
    'Turn clean plastic bottles into flower pots or seedling planters.',
    'Tumia chupa safi za plastiki kutengeneza vyombo vya maua au miche.',
    'plastic-before.jpg',
    'plastic-after.jpg'
  ],

  'Food scraps': [
    'Turn suitable food scraps into compost to enrich the soil.',
    'Tengeneza mboji kutokana na mabaki ya chakula ili kurutubisha udongo.'
  ],

  'Cardboard': [
    'Reuse cardboard for storage boxes or recycle it into new paper products.',
    'Tumia kadibodi kutengeneza masanduku au ichakate kuwa bidhaa mpya za karatasi.',
    'cardboard-before.jpg',
    'paper-after.jpg'
  ],

  'Battery': [
    'Not suitable for household upcycling. Take it to an authorised collector.',
    'Haifai kwa matumizi mapya nyumbani. Peleka kwa mkusanyaji aliyeidhinishwa.'
  ],

  'Broken glass': [
    'Not suitable for household crafts. Seek safe disposal guidance.',
    'Haifai kwa kazi za mikono nyumbani. Tafuta mwongozo wa utupaji salama.'
  ],

  'Glass bottle': [
    'Reuse intact glass bottles as decorative vases or storage containers.',
    'Tumia tena chupa za kioo zisizovunjika kama vyombo vya maua au kuhifadhi vitu.',
    'jar-before.jpg',
    'jar-after.jpg'
],

  'Aluminium can': [
    'Transform clean cans with smooth, safe edges into pencil holders.',
    'Tumia makopo safi yasiyo na kingo kali kutengeneza vyombo vya penseli.',
    'can-before.jpg',
    'can-after.jpg'
  ],

  'Newspaper': [
    'Reuse old newspapers for crafts, paper bags or packaging.',
    'Tumia magazeti ya zamani kwa kazi za mikono, mifuko ya karatasi au kufungashia.'
  ],

  'Fruit peels': [
    'Transform suitable fruit peels into nutrient-rich compost.',
    'Tengeneza mboji yenye virutubisho kutokana na maganda ya matunda.'
  ],

  'Plastic bag': [
    'Reuse existing bags where safe and legally permitted.',
    'Tumia tena mifuko iliyopo inapokuwa salama na inaporuhusiwa kisheria.'
  ]
};