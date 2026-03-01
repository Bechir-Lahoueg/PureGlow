import imgKeracnyl    from '../assets/produit/ducray-keracnyl-PP+.png';
import imgBrumeSolaire from '../assets/produit/brume-solaire-invisible-photosun-dermacare.png';
import imgCremeSolaire from '../assets/produit/creme-solaire-teintee-PS-PHOTOSUN-dermacare.png';
import imgAgeless      from '../assets/produit/ageless_creme_de_jour_peaux_mixte_grasses_50ml-vif-creme-du-jour.jpg';
import imgGelMiel      from '../assets/produit/gel_nettoyant_miel_camomille_vitamine_e_pour_peau_s_che-vif.jpg';
import imgHydraliss    from '../assets/produit/lait-corporel-hydratant-hydraliss-500ml-dermacare.png';
import imgMousse       from '../assets/produit/mousse_nettoyante_visage-vif.jpg';
import imgMerveillance from '../assets/produit/nux-creme-merveillance-rouge.webp';
import imgSvrB3        from '../assets/produit/siro-svr-empoule-B3.png';
import imgSvrHuile     from '../assets/produit/svr-huile-lavant-tropicale.png';

export const products = [
  {
    id: 1,
    name: "Ducray Kéracnyl PP+",
    category: "Soin Anti-Acné",
    description: "Crème purifiante haute tolérance spécialement formulée pour réduire les imperfections et les points noirs. Enrichie en acide salicylique, niacinamide et zinc PCA, elle régule le sébum, resserre les pores et prévient les nouvelles éruptions tout en respectant la fragilité de la peau acnéique.",
    benefits: ["Réduit imperfections et points noirs", "Régule le sébum", "Matifie et resserre les pores"],
    skinTypes: ["grasse", "mixte"],
    concerns: ["acne"],
    image: imgKeracnyl,
  },
  {
    id: 2,
    name: "Brume Solaire Invisible PhotoSun – Dermacare",
    category: "Protection Solaire SPF 50+",
    description: "Brume solaire invisible à spectre large SPF 50+ développée par Dermacare. Sa texture ultra-légère, non grasse et non collante, ne laisse aucune trace blanche et peut être appliquée sur le visage comme sur le corps. Protège efficacement des UVA, UVB et infrarouges.",
    benefits: ["Protection SPF 50+ large spectre", "Texture invisible sans résidu blanc", "Convient aux peaux réactives"],
    skinTypes: ["normale", "grasse", "mixte", "seche", "sensible"],
    concerns: [],
    image: imgBrumeSolaire,
  },
  {
    id: 3,
    name: "Crème Solaire Teintée PhotoSun – Dermacare",
    category: "Solaire Teintée SPF 50",
    description: "Crème solaire teintée SPF 50 de Dermacare qui protège les peaux de l'exposition solaire tout en unifiant le teint grâce à sa légère teinte adaptable. Enrichie en actifs anti-taches, elle prévient les hyperpigmentations induites par les UV et convient parfaitement aux peaux mixtes à normales.",
    benefits: ["SPF 50 haute protection", "Unifie et illumine le teint", "Prévient les taches pigmentaires"],
    skinTypes: ["normale", "mixte", "seche"],
    concerns: ["pigmentation"],
    image: imgCremeSolaire,
  },
  {
    id: 4,
    name: "Ageless Crème de Jour Peaux Mixtes/Grasses – VIF",
    category: "Anti-Âge Matifiant",
    description: "Crème de jour anti-âge de VIF spécialement conçue pour les peaux mixtes à grasses. Alliant peptides tenseurs, acide hyaluronique et complexe matifiant, elle lisse visiblement les rides tout en régulant la production de sébum. Texture gel-crème légère à séchage mat non comédogène.",
    benefits: ["Réduit rides et ridules", "Texture légère effet mat", "Hydratation sans excès de brillance"],
    skinTypes: ["mixte", "grasse"],
    concerns: ["wrinkles"],
    image: imgAgeless,
  },
  {
    id: 5,
    name: "Gel Nettoyant Miel Camomille Vit. E – VIF",
    category: "Nettoyant Douceur",
    description: "Gel nettoyant surgras formulé par VIF pour les peaux sèches et sensibles. Le trio miel naturel, extrait de camomille et vitamine E dissout délicatement impuretés et résidus de maquillage sans agresser la peau, tout en laissant un film protecteur nourrissant. Testé dermatologiquement.",
    benefits: ["Nettoie sans agresser ni assécher", "Apaise rougeurs et irritations", "Respecte le film hydrolipidique"],
    skinTypes: ["seche", "sensible"],
    concerns: ["redness"],
    image: imgGelMiel,
  },
  {
    id: 6,
    name: "Lait Corporel Hydraliss 500ml – Dermacare",
    category: "Hydratant Corps & Visage",
    description: "Lait corporel hydratant longue durée signé Dermacare, enrichi en beurre de karité, glycérine végétale et urée. Sa formule légère s'absorbe rapidement et restaure le film hydrolipidique pour une peau douce, souple et confortable pendant 24h. Idéal après le bain ou la douche.",
    benefits: ["Hydratation intense 24h", "Peau douce et veloutée", "Absorption rapide sans résidu gras"],
    skinTypes: ["seche", "normale"],
    concerns: [],
    image: imgHydraliss,
  },
  {
    id: 7,
    name: "Mousse Nettoyante Visage – VIF",
    category: "Nettoyant Moussant Quotidien",
    description: "Mousse nettoyante visage de VIF à la texture aérienne et onctueuse. Élimine efficacement sébum, impuretés et résidus de pollution sans occlure les pores ni perturber le microbiome cutané. Formule sans sulfates agressifs, enrichie en agents hydratants pour un confort immédiat après rinçage.",
    benefits: ["Nettoie en profondeur sans agresser", "Texture mousse douce et enveloppante", "Élimine le maquillage et la pollution"],
    skinTypes: ["normale", "mixte", "grasse"],
    concerns: [],
    image: imgMousse,
  },
  {
    id: 8,
    name: "Crème Merveilleuse Lift Rouge – Nuxe",
    category: "Anti-Âge Expert Nourissant",
    description: "Crème anti-âge prestige de Nuxe enrichie en extrait de Rose Centifolia, en acide hyaluronique et en huile précieuse de Magnolia. Cette formule haute nutrition lisse intensément les rides installées, redensifie le derme et affine l'ovale du visage pour un effet liftant visible dès 4 semaines. Idéale pour les peaux matures sèches.",
    benefits: ["Lisse profondément les rides", "Raffermit et redensifie", "Éclat et luminosité retrouvés"],
    skinTypes: ["seche", "normale"],
    concerns: ["wrinkles"],
    image: imgMerveillance,
  },
  {
    id: 9,
    name: "Ampoule B3 Niacinamide 12% – SVR",
    category: "Sérum Correcteur Multi-Cibles",
    description: "Sérum concentré de SVR dosé à 12% de niacinamide (vitamine B3) pour une action correctrice puissante et polyvalente. Estompe les taches brunes et les cicatrices post-acné, resserre les pores, contrôle le sébum et renforce la barrière cutanée. Formule tolérée par les peaux sensibles, sans parfum, testée dermatologiquement.",
    benefits: ["Estompe taches et cicatrices d'acné", "Resserre les pores visibles", "Unifie et lisse le grain de peau"],
    skinTypes: ["normale", "mixte", "grasse", "sensible"],
    concerns: ["pigmentation", "acne"],
    image: imgSvrB3,
  },
  {
    id: 10,
    name: "Huile Lavante Tropicale – SVR",
    category: "Huile Nettoyante Démaquillante",
    description: "Huile nettoyante démaquillante au parfum tropical de SVR, à base d'huile de coco fractionnée et de monoï de Tahiti. Elle dissout en douceur le maquillage résistant à l'eau, les SPF et les impuretés tout en laissant la peau parfaitement nourrie et confortable. Se transforme en lait émulsifiant au contact de l'eau.",
    benefits: ["Démaquille maquillage waterproof et SPF", "Nourrit pendant le nettoyage", "Peau souple et confortable"],
    skinTypes: ["seche", "sensible", "normale"],
    concerns: [],
    image: imgSvrHuile,
  },
];

