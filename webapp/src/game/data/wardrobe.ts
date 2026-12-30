import type { WeaponId } from '../types';

export type Gender = 'male' | 'female';

export type HairStyleId =
  | 'hair_short_crop'
  | 'hair_quiff'
  | 'hair_bob'
  | 'hair_ponytail'
  | 'hair_long_waves'
  | 'hair_bun'
  | 'hair_hijab';

export type GarmentGlbId =
  | 'garment_male_suit'
  | 'garment_skirt_pleated'
  | 'garment_dress_maxi'
  | 'garment_trench_coat'
  | 'garment_cape'
  | 'garment_sari_drape';

export type OutfitCategory =
  | 'Menswear'
  | 'Tops'
  | 'Dresses & One-Pieces'
  | 'Bottoms'
  | 'Outerwear'
  | 'Swimwear, Sleepwear & Intimates';

export interface OutfitDef {
  id: string;
  name: string;
  gender: Gender;
  category: OutfitCategory;
  /** Optional 3D silhouette GLB mounted to RIG_Hips */
  garmentGlb?: GarmentGlbId;
  /** Optional scale override applied to garment GLB [x, y, z] */
  garmentScale?: [number, number, number];
  /** Optional forced hair GLB (e.g. hijab, abaya, jilbab sets) */
  hairOverride?: HairStyleId;
  /** Match lower body/pelvis color to garment so skirts/saris never show a waistband mismatch */
  seamlessBottom?: boolean;
  /** Default color palette swatch (can be customized live in Wardrobe UI) */
  topColor: string;
  bottomColor: string;
  garmentColor?: string;
  shoeColor: string;
  /** Skin tone / fabric coverage styling hint */
  sleeveMode?: 'long' | 'short' | 'sleeveless' | 'layered';
  roughness?: number;
  metalness?: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export const HAIR_STYLES: Array<{ id: HairStyleId; label: string; genderHint: 'male' | 'female' | 'both' }> = [
  { id: 'hair_short_crop', label: 'Short Crop', genderHint: 'male' },
  { id: 'hair_quiff', label: 'Executive Quiff', genderHint: 'male' },
  { id: 'hair_bob', label: 'Classic Bob', genderHint: 'female' },
  { id: 'hair_ponytail', label: 'Flowing Ponytail', genderHint: 'female' },
  { id: 'hair_long_waves', label: 'Long Waves', genderHint: 'female' },
  { id: 'hair_bun', label: 'High Bun', genderHint: 'female' },
  { id: 'hair_hijab', label: 'Hijab Wrap', genderHint: 'female' },
];

export const SKIN_SWATCHES: ColorSwatch[] = [
  { name: 'Porcelain', hex: '#f0d5be' },
  { name: 'Warm Sand', hex: '#e2b996' },
  { name: 'Golden Olive', hex: '#c9976e' },
  { name: 'Bronze', hex: '#ab744e' },
  { name: 'Caramel', hex: '#8b593a' },
  { name: 'Espresso', hex: '#633c26' },
];

export const HAIR_SWATCHES: ColorSwatch[] = [
  { name: 'Jet Black', hex: '#181414' },
  { name: 'Dark Espresso', hex: '#2f221b' },
  { name: 'Chestnut', hex: '#593725' },
  { name: 'Auburn', hex: '#7c3622' },
  { name: 'Honey Blonde', hex: '#c79b52' },
  { name: 'Platinum', hex: '#dfd7c5' },
  { name: 'Silver', hex: '#90959e' },
  { name: 'Deep Plum', hex: '#4b253d' },
];

export const FABRIC_SWATCHES: ColorSwatch[] = [
  { name: 'Obsidian Noir', hex: '#1f232b' },
  { name: 'Midnight Navy', hex: '#223352' },
  { name: 'Crimson Silk', hex: '#9e2230' },
  { name: 'Emerald Jewel', hex: '#1f6e52' },
  { name: 'Ivory Pearl', hex: '#ece6d8' },
  { name: 'Amber Gold', hex: '#d49a38' },
  { name: 'Cobalt Blue', hex: '#2e6ab5' },
  { name: 'Dusty Rose', hex: '#d48195' },
  { name: 'Sage Linen', hex: '#6d8f72' },
  { name: 'Terracotta', hex: '#b85b40' },
  { name: 'Plum Velvet', hex: '#612d5e' },
  { name: 'Teal Breeze', hex: '#2f8c91' },
  { name: 'Indigo Denim', hex: '#384f73' },
  { name: 'Coral Sunset', hex: '#e06753' },
  { name: 'Charcoal', hex: '#3d424c' },
  { name: 'Camel Tan', hex: '#b0895c' },
];

function mk(
  id: string,
  name: string,
  gender: Gender,
  category: OutfitCategory,
  topColor: string,
  bottomColor: string,
  opts: Partial<Omit<OutfitDef, 'id' | 'name' | 'gender' | 'category' | 'topColor' | 'bottomColor'>> = {},
): OutfitDef {
  return {
    id,
    name,
    gender,
    category,
    topColor,
    bottomColor,
    shoeColor: opts.shoeColor ?? '#24262c',
    garmentGlb: opts.garmentGlb,
    garmentScale: opts.garmentScale,
    hairOverride: opts.hairOverride,
    seamlessBottom: opts.seamlessBottom,
    garmentColor: opts.garmentColor ?? (opts.garmentGlb ? topColor : undefined),
    sleeveMode: opts.sleeveMode ?? 'short',
    roughness: opts.roughness ?? 0.78,
    metalness: opts.metalness ?? 0.04,
  };
}

/**
 * Full stylized PG-13 game-safe wardrobe catalog covering every named item
 * requested for both male and female characters.
 *
 * NOTE: Unique 3D drapery silhouettes come from the 5 modular Blender GLBs
 * (garment_skirt_pleated, garment_dress_maxi, garment_trench_coat, garment_cape,
 * garment_sari_drape) + hair_hijab; individual named cuts map onto those
 * silhouettes with distinct proportions, colors, and material roughness/finish.
 */
export const OUTFIT_CATALOG: OutfitDef[] = [
  // ======================== V4 HUMAN+MODEL.RAR HEROES ========================
  mk('m_hero_v4', 'V4 Hero (Jacket)', 'male', 'Menswear', '#242b38', '#1d222c', {
    sleeveMode: 'long', roughness: 0.42, metalness: 0.08,
  }),
  mk('f_hero_v4', 'V4 Heroine (Casual)', 'female', 'Tops', '#2e6ab5', '#384f73', {
    sleeveMode: 'short', roughness: 0.72, metalness: 0.04,
  }),
  // ======================== MALE (10 curated + all 8 requested) ========================
  mk('m_tactical_suit', 'John Wick Suit', 'male', 'Menswear', '#242b38', '#1b2029', {
    garmentGlb: 'garment_male_suit', garmentScale: [1.0, 1.0, 1.0], garmentColor: '#232a36', sleeveMode: 'long', roughness: 0.48, metalness: 0.12,
  }),
  mk('m_tshirt', 'T-Shirt', 'male', 'Menswear', '#2c789c', '#363b47', { sleeveMode: 'short' }),
  mk('m_shirt', 'Button-Down Shirt', 'male', 'Menswear', '#ece6d8', '#2c3648', { sleeveMode: 'long', roughness: 0.65 }),
  mk('m_pant', 'Tailored Pants', 'male', 'Menswear', '#455163', '#232830', { sleeveMode: 'short' }),
  mk('m_shacket', 'Shacket', 'male', 'Menswear', '#6e4c36', '#2e3a4d', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.0, 0.62, 1.0], garmentColor: '#755038', sleeveMode: 'long', roughness: 0.88,
  }),
  mk('m_hoodie', 'Hoodie', 'male', 'Menswear', '#3b4252', '#262b35', { sleeveMode: 'long', roughness: 0.92 }),
  mk('m_inner_tshirt', 'Inner T-Shirt', 'male', 'Menswear', '#e8e4dc', '#3d4554', { sleeveMode: 'short', roughness: 0.86 }),
  mk('m_underwear', 'Loungewear Boxers', 'male', 'Menswear', '#d8d5cf', '#2f4b7c', { sleeveMode: 'sleeveless', shoeColor: '#b89474' }),
  mk('m_beach_costume', 'Beach Costume', 'male', 'Menswear', '#e06753', '#28a3a8', { sleeveMode: 'short', shoeColor: '#8d6442', roughness: 0.72 }),
  mk('m_leather_coat', 'Noir Trench Coat', 'male', 'Outerwear', '#25262b', '#1b1d22', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.03, 1.04, 1.03], garmentColor: '#222429', sleeveMode: 'long', roughness: 0.4, metalness: 0.16,
  }),

  // ======================== FEMALE: TOPS (16 exact items) ========================
  mk('f_blouse', 'Blouse', 'female', 'Tops', '#ece4da', '#2d3748', { sleeveMode: 'long', roughness: 0.62 }),
  mk('f_shirt', 'Shirt', 'female', 'Tops', '#d8e2eb', '#2a3342', { sleeveMode: 'long', roughness: 0.68 }),
  mk('f_tshirt', 'T-Shirt', 'female', 'Tops', '#e06753', '#384f73', { sleeveMode: 'short' }),
  mk('f_polo_shirt', 'Polo Shirt', 'female', 'Tops', '#2f8c91', '#ece6d8', { sleeveMode: 'short', roughness: 0.76 }),
  mk('f_camisole', 'Camisole', 'female', 'Tops', '#d48195', '#343b47', { sleeveMode: 'sleeveless', roughness: 0.52 }),
  mk('f_tank_top', 'Tank Top', 'female', 'Tops', '#f2ede4', '#384f73', { sleeveMode: 'sleeveless' }),
  mk('f_halter_top', 'Halter Top', 'female', 'Tops', '#d49a38', '#222730', { sleeveMode: 'sleeveless', roughness: 0.6 }),
  mk('f_bodysuit', 'Bodysuit', 'female', 'Tops', '#222429', '#384f73', { sleeveMode: 'long', roughness: 0.48 }),
  mk('f_crop_top', 'Crop Top', 'female', 'Tops', '#e06753', '#2e3e58', { sleeveMode: 'short' }),
  mk('f_tunic', 'Tunic', 'female', 'Tops', '#6d8f72', '#2d2d34', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.96, 0.78, 0.96], garmentColor: '#6d8f72', seamlessBottom: false, sleeveMode: 'long',
  }),
  mk('f_sweater', 'Sweater', 'female', 'Tops', '#b85b40', '#2c3340', { sleeveMode: 'long', roughness: 0.94 }),
  mk('f_cardigan', 'Cardigan', 'female', 'Tops', '#b0895c', '#3d424c', {
    garmentGlb: 'garment_trench_coat', garmentScale: [0.96, 0.68, 0.96], garmentColor: '#b0895c', sleeveMode: 'long', roughness: 0.92,
  }),
  mk('f_hoodie', 'Hoodie', 'female', 'Tops', '#612d5e', '#262b35', { sleeveMode: 'long', roughness: 0.92 }),
  mk('f_bolero', 'Bolero', 'female', 'Tops', '#20242c', '#9e2230', { sleeveMode: 'long', roughness: 0.6 }),
  mk('f_corset', 'Corset', 'female', 'Tops', '#6b1d2e', '#1f232b', { sleeveMode: 'sleeveless', roughness: 0.45, metalness: 0.08 }),
  mk('f_waistcoat', 'Waistcoat', 'female', 'Tops', '#3d424c', '#1f232b', { sleeveMode: 'long', roughness: 0.65 }),

  // ======================== FEMALE: DRESSES & ONE-PIECES (27 exact items) ========================
  mk('f_aline_dress', 'A-Line Dress', 'female', 'Dresses & One-Pieces', '#2e6ab5', '#2e6ab5', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.06, 1.15, 1.06], seamlessBottom: true, sleeveMode: 'short',
  }),
  mk('f_bodycon_dress', 'Bodycon Dress', 'female', 'Dresses & One-Pieces', '#9e2230', '#9e2230', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.84, 1.06, 0.84], seamlessBottom: true, sleeveMode: 'sleeveless', roughness: 0.45,
  }),
  mk('f_maxi_dress', 'Maxi Dress', 'female', 'Dresses & One-Pieces', '#1f6e52', '#1f6e52', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.02, 1.02, 1.02], seamlessBottom: true, sleeveMode: 'sleeveless',
  }),
  mk('f_midi_dress', 'Midi Dress', 'female', 'Dresses & One-Pieces', '#b85b40', '#b85b40', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [0.95, 0.78, 0.95], seamlessBottom: true, sleeveMode: 'short',
  }),
  mk('f_mini_dress', 'Mini Dress', 'female', 'Dresses & One-Pieces', '#d48195', '#d48195', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.96, 0.78, 0.96], seamlessBottom: true, sleeveMode: 'sleeveless',
  }),
  mk('f_wrap_dress', 'Wrap Dress', 'female', 'Dresses & One-Pieces', '#612d5e', '#612d5e', {
    garmentGlb: 'garment_sari_drape', garmentScale: [0.96, 0.84, 0.96], seamlessBottom: true, sleeveMode: 'short',
  }),
  mk('f_shirt_dress', 'Shirt Dress', 'female', 'Dresses & One-Pieces', '#c5b89e', '#c5b89e', {
    garmentGlb: 'garment_trench_coat', garmentScale: [0.96, 0.92, 0.96], seamlessBottom: true, sleeveMode: 'long',
  }),
  mk('f_sheath_dress', 'Sheath Dress', 'female', 'Dresses & One-Pieces', '#223352', '#223352', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.85, 1.15, 0.85], seamlessBottom: true, sleeveMode: 'sleeveless',
  }),
  mk('f_shift_dress', 'Shift Dress', 'female', 'Dresses & One-Pieces', '#e06753', '#e06753', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.98, 0.92, 0.98], seamlessBottom: true, sleeveMode: 'short',
  }),
  mk('f_slip_dress', 'Slip Dress', 'female', 'Dresses & One-Pieces', '#d49a38', '#d49a38', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [0.86, 0.86, 0.86], seamlessBottom: true, sleeveMode: 'sleeveless', roughness: 0.34, metalness: 0.14,
  }),
  mk('f_ball_gown', 'Ball Gown', 'female', 'Dresses & One-Pieces', '#7c1d34', '#7c1d34', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.34, 1.05, 1.28], seamlessBottom: true, sleeveMode: 'sleeveless', roughness: 0.36, metalness: 0.18,
  }),
  mk('f_cocktail_dress', 'Cocktail Dress', 'female', 'Dresses & One-Pieces', '#1f232b', '#1f232b', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.94, 0.96, 0.94], seamlessBottom: true, sleeveMode: 'sleeveless', roughness: 0.38,
  }),
  mk('f_sundress', 'Sundress', 'female', 'Dresses & One-Pieces', '#f0c450', '#f0c450', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.08, 1.04, 1.08], seamlessBottom: true, sleeveMode: 'sleeveless',
  }),
  mk('f_kaftan', 'Kaftan', 'female', 'Dresses & One-Pieces', '#2f8c91', '#2f8c91', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.18, 1.0, 1.14], seamlessBottom: true, sleeveMode: 'long',
  }),
  mk('f_pinafore', 'Pinafore', 'female', 'Dresses & One-Pieces', '#384f73', '#ece6d8', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.02, 0.94, 1.02], garmentColor: '#384f73', seamlessBottom: true, sleeveMode: 'short',
  }),
  mk('f_romper', 'Romper', 'female', 'Dresses & One-Pieces', '#e06753', '#e06753', { sleeveMode: 'short' }),
  mk('f_jumpsuit', 'Jumpsuit', 'female', 'Dresses & One-Pieces', '#223352', '#223352', { sleeveMode: 'long', roughness: 0.65 }),
  mk('f_playsuit', 'Playsuit', 'female', 'Dresses & One-Pieces', '#6d8f72', '#6d8f72', { sleeveMode: 'sleeveless' }),
  mk('f_overalls', 'Overalls', 'female', 'Dresses & One-Pieces', '#384f73', '#384f73', { sleeveMode: 'short', roughness: 0.88 }),
  mk('f_kimono', 'Kimono', 'female', 'Dresses & One-Pieces', '#9e2230', '#d49a38', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.06, 0.96, 1.02], garmentColor: '#9e2230', seamlessBottom: true, sleeveMode: 'long', roughness: 0.42,
  }),
  mk('f_sari', 'Sari', 'female', 'Dresses & One-Pieces', '#b81d38', '#b81d38', {
    garmentGlb: 'garment_sari_drape', garmentScale: [1.0, 1.0, 1.0], seamlessBottom: true, sleeveMode: 'short', roughness: 0.36, metalness: 0.16,
  }),
  mk('f_salwar_kameez', 'Salwar Kameez', 'female', 'Dresses & One-Pieces', '#1f6e52', '#ece6d8', {
    garmentGlb: 'garment_trench_coat', garmentScale: [0.98, 0.88, 0.98], garmentColor: '#1f6e52', sleeveMode: 'long', roughness: 0.56,
  }),
  mk('f_sharara', 'Sharara', 'female', 'Dresses & One-Pieces', '#d49a38', '#9e2230', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.14, 0.98, 1.14], garmentColor: '#9e2230', seamlessBottom: true, sleeveMode: 'long', roughness: 0.38, metalness: 0.14,
  }),
  mk('f_lehenga', 'Lehenga', 'female', 'Dresses & One-Pieces', '#9e2230', '#d49a38', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.28, 1.02, 1.24], garmentColor: '#9e2230', seamlessBottom: true, sleeveMode: 'short', roughness: 0.34, metalness: 0.2,
  }),
  mk('f_abaya', 'Abaya', 'female', 'Dresses & One-Pieces', '#1b1f26', '#1b1f26', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.08, 1.03, 1.08], hairOverride: 'hair_hijab', seamlessBottom: true, sleeveMode: 'long', roughness: 0.66,
  }),
  mk('f_hijab', 'Hijab Modest Set', 'female', 'Dresses & One-Pieces', '#3f6280', '#2b323d', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.02, 0.98, 1.02], garmentColor: '#3f6280', hairOverride: 'hair_hijab', seamlessBottom: true, sleeveMode: 'long',
  }),
  mk('f_jilbab', 'Jilbab', 'female', 'Dresses & One-Pieces', '#4b5b4e', '#4b5b4e', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.12, 1.03, 1.12], hairOverride: 'hair_hijab', seamlessBottom: true, sleeveMode: 'long', roughness: 0.72,
  }),

  // ======================== FEMALE: BOTTOMS (19 exact items) ========================
  mk('f_jeans', 'Jeans', 'female', 'Bottoms', '#ece6d8', '#384f73', { sleeveMode: 'short', roughness: 0.9 }),
  mk('f_jeggings', 'Jeggings', 'female', 'Bottoms', '#d48195', '#2a3d5e', { sleeveMode: 'short', roughness: 0.62 }),
  mk('f_trousers', 'Trousers', 'female', 'Bottoms', '#1f232b', '#b0895c', { sleeveMode: 'long', roughness: 0.68 }),
  mk('f_leggings', 'Leggings', 'female', 'Bottoms', '#6d8f72', '#1d2026', { sleeveMode: 'long', roughness: 0.56 }),
  mk('f_palazzo_pants', 'Palazzo Pants', 'female', 'Bottoms', '#ece6d8', '#b85b40', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.06, 0.94, 0.92], garmentColor: '#b85b40', seamlessBottom: true,
  }),
  mk('f_harem_pants', 'Harem Pants', 'female', 'Bottoms', '#223352', '#612d5e', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.08, 1.1, 1.08], garmentColor: '#612d5e', seamlessBottom: true,
  }),
  mk('f_culottes', 'Culottes', 'female', 'Bottoms', '#ece6d8', '#3d424c', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.02, 1.12, 1.02], garmentColor: '#3d424c', seamlessBottom: true,
  }),
  mk('f_joggers', 'Joggers', 'female', 'Bottoms', '#3d424c', '#636873', { sleeveMode: 'long', roughness: 0.9 }),
  mk('f_cargo_pants', 'Cargo Pants', 'female', 'Bottoms', '#1f232b', '#5d6b4e', { sleeveMode: 'short', roughness: 0.88 }),
  mk('f_bell_bottoms', 'Bell-Bottom Pants', 'female', 'Bottoms', '#e06753', '#384f73', { sleeveMode: 'short' }),
  mk('f_shorts', 'Shorts', 'female', 'Bottoms', '#ece6d8', '#466187', { sleeveMode: 'short' }),
  mk('f_bermuda_shorts', 'Bermuda Shorts', 'female', 'Bottoms', '#2f8c91', '#b0895c', { sleeveMode: 'short' }),
  mk('f_pencil_skirt', 'Pencil Skirt', 'female', 'Bottoms', '#ece6d8', '#1f232b', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.84, 1.08, 0.84], garmentColor: '#1f232b', seamlessBottom: true,
  }),
  mk('f_pleated_skirt', 'Pleated Skirt', 'female', 'Bottoms', '#ece6d8', '#223352', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.04, 1.0, 1.04], garmentColor: '#223352', seamlessBottom: true,
  }),
  mk('f_mini_skirt', 'Mini Skirt', 'female', 'Bottoms', '#20242c', '#9e2230', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.95, 0.72, 0.95], garmentColor: '#9e2230', seamlessBottom: true,
  }),
  mk('f_maxi_skirt', 'Maxi Skirt', 'female', 'Bottoms', '#ece6d8', '#1f6e52', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [1.04, 0.98, 1.04], garmentColor: '#1f6e52', seamlessBottom: true,
  }),
  mk('f_wrap_skirt', 'Wrap Skirt', 'female', 'Bottoms', '#ece6d8', '#b85b40', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.96, 0.96, 0.96], garmentColor: '#b85b40', seamlessBottom: true,
  }),
  mk('f_gored_skirt', 'Gored Skirt', 'female', 'Bottoms', '#d48195', '#612d5e', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.1, 1.08, 1.1], garmentColor: '#612d5e', seamlessBottom: true,
  }),
  mk('f_handkerchief_skirt', 'Handkerchief Skirt', 'female', 'Bottoms', '#ece6d8', '#2f8c91', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.16, 1.05, 1.16], garmentColor: '#2f8c91', seamlessBottom: true,
  }),

  // ======================== FEMALE: OUTERWEAR (13 exact items) ========================
  mk('f_jacket', 'Jacket', 'female', 'Outerwear', '#24272e', '#384f73', {
    garmentGlb: 'garment_trench_coat', garmentScale: [0.98, 0.58, 0.98], garmentColor: '#24272e', sleeveMode: 'long', roughness: 0.44, metalness: 0.14,
  }),
  mk('f_blazer', 'Blazer', 'female', 'Outerwear', '#223352', '#1f232b', {
    garmentGlb: 'garment_trench_coat', garmentScale: [0.96, 0.68, 0.96], garmentColor: '#223352', sleeveMode: 'long', roughness: 0.62,
  }),
  mk('f_trench_coat', 'Trench Coat', 'female', 'Outerwear', '#b0895c', '#22242a', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.02, 1.02, 1.02], garmentColor: '#b0895c', sleeveMode: 'long', roughness: 0.72,
  }),
  mk('f_overcoat', 'Overcoat', 'female', 'Outerwear', '#3d424c', '#1f232b', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.06, 1.08, 1.06], garmentColor: '#3d424c', sleeveMode: 'long', roughness: 0.85,
  }),
  mk('f_parka', 'Parka', 'female', 'Outerwear', '#5d6b4e', '#262b35', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.08, 0.86, 1.08], garmentColor: '#5d6b4e', sleeveMode: 'long', roughness: 0.82,
  }),
  mk('f_anorak', 'Anorak', 'female', 'Outerwear', '#e06753', '#2a3342', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.04, 0.76, 1.04], garmentColor: '#e06753', sleeveMode: 'long', roughness: 0.52,
  }),
  mk('f_windbreaker', 'Windbreaker', 'female', 'Outerwear', '#2f8c91', '#1f232b', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.0, 0.64, 1.0], garmentColor: '#2f8c91', sleeveMode: 'long', roughness: 0.36, metalness: 0.1,
  }),
  mk('f_poncho', 'Poncho', 'female', 'Outerwear', '#b85b40', '#384f73', {
    garmentGlb: 'garment_cape', garmentScale: [1.18, 0.86, 1.08], garmentColor: '#b85b40', sleeveMode: 'long', roughness: 0.9,
  }),
  mk('f_cape', 'Cape', 'female', 'Outerwear', '#612d5e', '#1f232b', {
    garmentGlb: 'garment_cape', garmentScale: [1.04, 1.02, 1.04], garmentColor: '#612d5e', sleeveMode: 'long', roughness: 0.68,
  }),
  mk('f_cloak', 'Cloak', 'female', 'Outerwear', '#1f232b', '#1b1d22', {
    garmentGlb: 'garment_cape', garmentScale: [1.18, 1.12, 1.1], garmentColor: '#1f232b', sleeveMode: 'long', roughness: 0.82,
  }),
  mk('f_shawl', 'Shawl', 'female', 'Outerwear', '#d49a38', '#612d5e', {
    garmentGlb: 'garment_sari_drape', garmentScale: [1.02, 0.72, 1.02], garmentColor: '#d49a38', sleeveMode: 'long', roughness: 0.56,
  }),
  mk('f_duster', 'Duster', 'female', 'Outerwear', '#6d8f72', '#ece6d8', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.0, 1.12, 1.0], garmentColor: '#6d8f72', sleeveMode: 'long',
  }),
  mk('f_cardigan_coat', 'Cardigan Coat', 'female', 'Outerwear', '#b0895c', '#2c3340', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.04, 0.96, 1.04], garmentColor: '#b0895c', sleeveMode: 'long', roughness: 0.94,
  }),

  // ======================== FEMALE: SWIMWEAR, SLEEPWEAR & INTIMATES (16 exact PG-13 items) ========================
  mk('f_bikini', 'Bikini (Beach Set)', 'female', 'Swimwear, Sleepwear & Intimates', '#2f8c91', '#2f8c91', { sleeveMode: 'sleeveless', roughness: 0.4 }),
  mk('f_swimsuit', 'Swimsuit (One-Piece)', 'female', 'Swimwear, Sleepwear & Intimates', '#9e2230', '#9e2230', { sleeveMode: 'sleeveless', roughness: 0.36 }),
  mk('f_tankini', 'Tankini', 'female', 'Swimwear, Sleepwear & Intimates', '#e06753', '#223352', { sleeveMode: 'sleeveless', roughness: 0.44 }),
  mk('f_rash_guard', 'Rash Guard', 'female', 'Swimwear, Sleepwear & Intimates', '#2e6ab5', '#1f232b', { sleeveMode: 'long', roughness: 0.38 }),
  mk('f_pajamas', 'Pajamas', 'female', 'Swimwear, Sleepwear & Intimates', '#d48195', '#d48195', { sleeveMode: 'long', roughness: 0.85 }),
  mk('f_nightgown', 'Nightgown', 'female', 'Swimwear, Sleepwear & Intimates', '#ece6d8', '#ece6d8', {
    garmentGlb: 'garment_dress_maxi', garmentScale: [0.94, 0.92, 0.94], seamlessBottom: true, sleeveMode: 'short', roughness: 0.48,
  }),
  mk('f_robe', 'Robe', 'female', 'Swimwear, Sleepwear & Intimates', '#612d5e', '#612d5e', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.04, 1.0, 1.04], seamlessBottom: true, sleeveMode: 'long', roughness: 0.44,
  }),
  mk('f_bathrobe', 'Bathrobe', 'female', 'Swimwear, Sleepwear & Intimates', '#ece6d8', '#ece6d8', {
    garmentGlb: 'garment_trench_coat', garmentScale: [1.1, 0.96, 1.1], seamlessBottom: true, sleeveMode: 'long', roughness: 0.98,
  }),
  mk('f_bra', 'Sports Bralette Set', 'female', 'Swimwear, Sleepwear & Intimates', '#3d424c', '#3d424c', { sleeveMode: 'sleeveless', roughness: 0.62 }),
  mk('f_panties', 'Lounge Short Set', 'female', 'Swimwear, Sleepwear & Intimates', '#d48195', '#ece6d8', { sleeveMode: 'sleeveless', roughness: 0.72 }),
  mk('f_slip', 'Slip', 'female', 'Swimwear, Sleepwear & Intimates', '#e6dcd2', '#e6dcd2', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.92, 0.92, 0.92], seamlessBottom: true, sleeveMode: 'sleeveless', roughness: 0.34,
  }),
  mk('f_petticoat', 'Petticoat', 'female', 'Swimwear, Sleepwear & Intimates', '#f0ece4', '#f0ece4', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [1.22, 1.0, 1.22], seamlessBottom: true, sleeveMode: 'sleeveless', roughness: 0.82,
  }),
  mk('f_camisole_int', 'Camisole (Lounge)', 'female', 'Swimwear, Sleepwear & Intimates', '#e6dcd2', '#d48195', { sleeveMode: 'sleeveless', roughness: 0.46 }),
  mk('f_hosiery', 'Hosiery Ensemble', 'female', 'Swimwear, Sleepwear & Intimates', '#22242a', '#353130', {
    garmentGlb: 'garment_skirt_pleated', garmentScale: [0.94, 0.78, 0.94], garmentColor: '#22242a', seamlessBottom: false, roughness: 0.52,
  }),
  mk('f_tights', 'Tights Set', 'female', 'Swimwear, Sleepwear & Intimates', '#9e2230', '#1f2126', { sleeveMode: 'long', roughness: 0.58 }),
  mk('f_socks', 'Socks & Lounge', 'female', 'Swimwear, Sleepwear & Intimates', '#6d8f72', '#384f73', { shoeColor: '#f0ece4', sleeveMode: 'short' }),
];

export const OUTFIT_MAP = new Map<string, OutfitDef>(OUTFIT_CATALOG.map((o) => [o.id, o]));

export function getOutfitDef(id?: string): OutfitDef {
  return (id && OUTFIT_MAP.get(id)) || OUTFIT_CATALOG[0];
}

export function getOutfitsForGender(gender: Gender): OutfitDef[] {
  return OUTFIT_CATALOG.filter((o) => o.gender === gender);
}

export function getCategoriesForGender(gender: Gender): OutfitCategory[] {
  const seen = new Set<OutfitCategory>();
  const res: OutfitCategory[] = [];
  for (const o of OUTFIT_CATALOG) {
    if (o.gender === gender && !seen.has(o.category)) {
      seen.add(o.category);
      res.push(o.category);
    }
  }
  return res;
}

// ======================== ALL 8 COMBAT WEAPONS ========================

export interface WeaponSpec {
  id: WeaponId;
  slot: number;
  name: string;
  shortLabel: string;
  glb?: string;
  isGun: boolean;
  isBlade: boolean;
  isAutomatic: boolean;
  damage: number;
  range: number;
  cooldown: number;      // seconds between swings / shots
  hitstopSec: number;    // Street Fighter impact freeze frame duration
  knockback: number;
  magSize: number;
  reloadSec: number;
  pellets: number;       // 5 for shotgun, 1 for others
  spread: number;        // radians cone spread
  muzzleOffset: number;
  tracerColor: string;
}

export const WEAPON_ORDER: WeaponId[] = [
  'fists',
  'karambit',
  'tanto',
  'machete',
  'pistol',
  'smg',
  'shotgun',
  'rifle',
];

export const WEAPON_SPECS: Record<WeaponId, WeaponSpec> = {
  fists: {
    id: 'fists',
    slot: 1,
    name: 'Street Fighter Fists',
    shortLabel: 'FISTS',
    isGun: false,
    isBlade: false,
    isAutomatic: false,
    damage: 14,
    range: 2.65,
    cooldown: 0.28,
    hitstopSec: 0.045,
    knockback: 5.5,
    magSize: 0,
    reloadSec: 0,
    pellets: 0,
    spread: 0,
    muzzleOffset: 0,
    tracerColor: '#ffe082',
  },
  karambit: {
    id: 'karambit',
    slot: 2,
    name: 'Karambit Claw',
    shortLabel: 'KARAMBIT',
    glb: './models/wpn_karambit.glb',
    isGun: false,
    isBlade: true,
    isAutomatic: false,
    damage: 24,
    range: 2.75,
    cooldown: 0.26,
    hitstopSec: 0.055,
    knockback: 5.8,
    magSize: 0,
    reloadSec: 0,
    pellets: 0,
    spread: 0,
    muzzleOffset: 0,
    tracerColor: '#d0e8ff',
  },
  tanto: {
    id: 'tanto',
    slot: 3,
    name: 'Combat Tanto',
    shortLabel: 'TANTO',
    glb: './models/wpn_tanto.glb',
    isGun: false,
    isBlade: true,
    isAutomatic: false,
    damage: 28,
    range: 3.0,
    cooldown: 0.30,
    hitstopSec: 0.065,
    knockback: 6.4,
    magSize: 0,
    reloadSec: 0,
    pellets: 0,
    spread: 0,
    muzzleOffset: 0,
    tracerColor: '#c8ecff',
  },
  machete: {
    id: 'machete',
    slot: 4,
    name: 'Battle Machete',
    shortLabel: 'MACHETE',
    glb: './models/wpn_machete.glb',
    isGun: false,
    isBlade: true,
    isAutomatic: false,
    damage: 38,
    range: 3.4,
    cooldown: 0.40,
    hitstopSec: 0.085,
    knockback: 8.2,
    magSize: 0,
    reloadSec: 0,
    pellets: 0,
    spread: 0,
    muzzleOffset: 0,
    tracerColor: '#ffdd99',
  },
  pistol: {
    id: 'pistol',
    slot: 5,
    name: 'TTI 9mm Compensated',
    shortLabel: 'TTI 9MM',
    glb: './models/wpn_pistol_tti.glb',
    isGun: true,
    isBlade: false,
    isAutomatic: false,
    damage: 28,
    range: 72,
    cooldown: 0.19,
    hitstopSec: 0.025,
    knockback: 6.8,
    magSize: 21,
    reloadSec: 1.05,
    pellets: 1,
    spread: 0.008,
    muzzleOffset: 0.65,
    tracerColor: '#ffe88a',
  },
  smg: {
    id: 'smg',
    slot: 6,
    name: 'Suppressed SMG',
    shortLabel: 'SMG',
    glb: './models/wpn_smg.glb',
    isGun: true,
    isBlade: false,
    isAutomatic: true,
    damage: 18,
    range: 58,
    cooldown: 0.085,
    hitstopSec: 0.015,
    knockback: 4.8,
    magSize: 32,
    reloadSec: 1.25,
    pellets: 1,
    spread: 0.028,
    muzzleOffset: 0.78,
    tracerColor: '#ffd46e',
  },
  shotgun: {
    id: 'shotgun',
    slot: 7,
    name: 'Tactical Shotgun',
    shortLabel: 'SHOTGUN',
    glb: './models/wpn_shotgun.glb',
    isGun: true,
    isBlade: false,
    isAutomatic: false,
    damage: 16,
    range: 32,
    cooldown: 0.56,
    hitstopSec: 0.06,
    knockback: 11.5,
    magSize: 8,
    reloadSec: 1.55,
    pellets: 5,
    spread: 0.065,
    muzzleOffset: 0.92,
    tracerColor: '#ffae52',
  },
  rifle: {
    id: 'rifle',
    slot: 8,
    name: 'Tactical Carbine',
    shortLabel: 'CARBINE',
    glb: './models/wpn_rifle.glb',
    isGun: true,
    isBlade: false,
    isAutomatic: true,
    damage: 34,
    range: 92,
    cooldown: 0.125,
    hitstopSec: 0.03,
    knockback: 8.6,
    magSize: 30,
    reloadSec: 1.35,
    pellets: 1,
    spread: 0.012,
    muzzleOffset: 0.96,
    tracerColor: '#fff0a6',
  },
};
