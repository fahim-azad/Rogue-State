import type { GenderId, HairId } from '../types';

export const PLAYER_APPEARANCE = {
  name: 'Nico Reyes',
  gender: 'male' as GenderId,
  hairStyle: 'hair_quiff' as HairId,
  outfitId: 'm_hero_v4',
  shirtColor: '#2b3444',
  pantsColor: '#1d222c',
  garmentColor: '#2a3342',
  shoeColor: '#17191d',
  skinColor: '#e2b996',
  hairColor: '#261e1a',
  irisColor: '#4c3828',
};

export const COP_APPEARANCE = {
  shirtColor: '#1f324f',
  pantsColor: '#162030',
  shoeColor: '#12151a',
  skinColors: ['#f0d5be', '#e2b996', '#ab744e', '#8b593a'],
  hairColor: '#241e1a',
  hatColor: '#152236',
  irisColor: '#3a2c20',
};

export const MISSION_GIVERS = {
  rico: {
    name: 'Rico',
    letter: 'R',
    gender: 'male' as GenderId,
    hairStyle: 'hair_short_crop' as HairId,
    outfitId: 'm_shacket',
    shirtColor: '#d97a2e',
    pantsColor: '#30363f',
    garmentColor: '#9e5324',
    skinColor: '#c9976e',
    hairColor: '#1f1814',
  },
  dee: {
    name: 'Dee',
    letter: 'D',
    gender: 'female' as GenderId,
    hairStyle: 'hair_ponytail' as HairId,
    outfitId: 'f_sari',
    shirtColor: '#48a6b5',
    pantsColor: '#2a7b8c',
    garmentColor: '#2e8e9e',
    skinColor: '#ab744e',
    hairColor: '#1c1512',
  },
  vince: {
    name: 'Vince',
    letter: 'V',
    gender: 'male' as GenderId,
    hairStyle: 'hair_quiff' as HairId,
    outfitId: 'm_leather_coat',
    shirtColor: '#8f3943',
    pantsColor: '#23242b',
    garmentColor: '#352229',
    skinColor: '#e2b996',
    hairColor: '#3b332d',
  },
  marco: {
    name: 'Marco',
    letter: 'M',
    gender: 'male' as GenderId,
    hairStyle: 'hair_short_crop' as HairId,
    outfitId: 'm_hoodie',
    shirtColor: '#c92e36',
    pantsColor: '#2b2e36',
    garmentColor: '#c92e36',
    skinColor: '#c9976e',
    hairColor: '#1a1513',
  },
};

export const CIVILIAN_PALETTES = {
  shirts: [
    '#e05a47', '#f0b840', '#48a68f', '#5c8fd6', '#e896b0',
    '#f2ede4', '#7a63c4', '#d97d48', '#424a57', '#68b058',
    '#9e2230', '#1f6e52', '#d49a38', '#2e6ab5', '#612d5e',
  ],
  pants: ['#343b47', '#4f5d75', '#6e5f4f', '#2c3036', '#d8d0c0', '#3d5870', '#1f232b', '#4d3a3a'],
  skins: ['#f0d5be', '#e2b996', '#c9976e', '#ab744e', '#8b593a', '#633c26'],
  hairs: ['#181414', '#2f221b', '#593725', '#7c3622', '#c79b52', '#595b60', '#4b253d'],
  irises: ['#3b2a1e', '#59422b', '#2e5d7a', '#3f6e49', '#6b5340'],
  maleHairs: ['hair_short_crop', 'hair_quiff'] as HairId[],
  femaleHairs: ['hair_bob', 'hair_ponytail', 'hair_long_waves', 'hair_bun', 'hair_hijab'] as HairId[],
  maleOutfits: [
    'm_tshirt', 'm_shirt', 'm_pant', 'm_shacket', 'm_hoodie',
    'm_inner_tshirt', 'm_beach_costume', 'm_tactical_suit', 'm_leather_coat',
  ],
  femaleOutfits: [
    'f_blouse', 'f_tshirt', 'f_polo_shirt', 'f_sweater', 'f_cardigan', 'f_hoodie',
    'f_aline_dress', 'f_maxi_dress', 'f_midi_dress', 'f_mini_dress', 'f_sundress',
    'f_kaftan', 'f_jumpsuit', 'f_kimono', 'f_sari', 'f_salwar_kameez', 'f_sharara',
    'f_lehenga', 'f_abaya', 'f_hijab', 'f_jilbab', 'f_jeans', 'f_pleated_skirt',
    'f_maxi_skirt', 'f_trench_coat', 'f_cape', 'f_poncho', 'f_blazer', 'f_shawl',
  ],
};
