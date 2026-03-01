import { products } from './data/products';

/**
 * Tire un élément au hasard dans un tableau d'IDs
 */
const pickRandom = (ids) => {
  const idx = Math.floor(Math.random() * ids.length);
  return ids[idx];
};

/**
 * Moteur de recommandation de produits cosmétiques
 * Analyse le profil de peau et retourne le produit le plus adapté,
 * sélectionné aléatoirement parmi les meilleurs candidats.
 */
export const getRecommendation = (skinProfile) => {
  const { skinType, acne, redness, pigmentation, wrinkles, sunSensitivity } = skinProfile;

  // Priorité 1 : Protection solaire (sensibilité élevée)
  if (sunSensitivity === 'elevee') {
    return buildResult(pickRandom([2, 3]), skinProfile); // Brume invisible ou Crème teintée
  }

  // Priorité 2 : Taches pigmentaires
  if (pigmentation) {
    return buildResult(pickRandom([9, 3]), skinProfile); // SVR B3 ou Crème teintée PhotoSun
  }

  // Priorité 3 : Acné sur peau grasse ou mixte
  if (acne && (skinType === 'grasse' || skinType === 'mixte')) {
    return buildResult(pickRandom([1, 9]), skinProfile); // Keracnyl ou SVR B3
  }

  // Priorité 4 : Acné sur autre type de peau
  if (acne) {
    return buildResult(9, skinProfile); // SVR B3 Niacinamide
  }

  // Priorité 5 : Rides sur peau sèche ou normale
  if (wrinkles && (skinType === 'seche' || skinType === 'normale')) {
    return buildResult(pickRandom([8, 4]), skinProfile); // Nuxe Merveillance ou VIF Ageless
  }

  // Priorité 6 : Rides sur peau grasse ou mixte
  if (wrinkles) {
    return buildResult(4, skinProfile); // VIF Ageless Crème de Jour Mixte/Grasse
  }

  // Priorité 7 : Rougeurs sur peau sèche ou sensible
  if (redness && (skinType === 'seche' || skinType === 'sensible')) {
    return buildResult(pickRandom([5, 10]), skinProfile); // Gel Miel ou SVR Huile
  }

  // Priorité 8 : Peau sèche sans autre préoccupation majeure
  if (skinType === 'seche') {
    return buildResult(pickRandom([5, 6, 10]), skinProfile); // Gel Miel, Hydraliss, SVR Huile
  }

  // Priorité 9 : Peau sensible
  if (skinType === 'sensible') {
    return buildResult(pickRandom([5, 10]), skinProfile); // Gel Miel ou SVR Huile
  }

  // Priorité 10 : Peau grasse sans acné
  if (skinType === 'grasse') {
    return buildResult(pickRandom([1, 7]), skinProfile); // Keracnyl ou Mousse Nettoyante
  }

  // Priorité 11 : Peau mixte sans acné
  if (skinType === 'mixte') {
    return buildResult(pickRandom([7, 4]), skinProfile); // Mousse Nettoyante ou Ageless VIF
  }

  // Par défaut : Peau normale
  return buildResult(pickRandom([7, 6]), skinProfile); // Mousse Nettoyante ou Hydraliss
};

/**
 * Construit l'objet résultat avec le produit et les raisons personnalisées
 */
const buildResult = (productId, skinProfile) => {
  const product = products.find(p => p.id === productId);
  const reasons = [];

  if (skinProfile.sunSensitivity === 'elevee') {
    reasons.push("Forte sensibilité au soleil — protection haute indice indispensable");
  }
  if (skinProfile.pigmentation) {
    reasons.push("Taches pigmentaires détectées — actifs correcteurs et anti-taches conseillés");
  }
  if (skinProfile.acne) {
    reasons.push("Imperfections et acné présentes — soin purifiant et matifiant recommandé");
  }
  if (skinProfile.wrinkles) {
    reasons.push("Signes de l'âge visible — complexe anti-âge lissant préconisé");
  }
  if (skinProfile.redness) {
    reasons.push("Rougeurs et réactivité identifiées — formule apaisante en priorité");
  }

  if (skinProfile.skinType === 'seche') {
    reasons.push("Peau sèche — hydratation profonde et protection de la barrière cutanée");
  } else if (skinProfile.skinType === 'grasse') {
    reasons.push("Peau grasse — régulation du sébum sans assécher");
  } else if (skinProfile.skinType === 'mixte') {
    reasons.push("Peau mixte — équilibre entre zones grasses et zones sèches");
  } else if (skinProfile.skinType === 'sensible') {
    reasons.push("Peau sensible — formule douce respectueuse de la réactivité cutanée");
  } else {
    reasons.push("Peau normale — entretien quotidien et prévention");
  }

  return {
    product,
    reasons: reasons.length > 0 ? reasons : ["Soin soigneusement sélectionné pour votre profil cutané"],
    skinProfile,
  };
};

/**
 * Analyse la sévérité globale des préoccupations
 */
export const getSeverityScore = (skinProfile) => {
  let score = 0;
  
  if (skinProfile.acne) score += 3;
  if (skinProfile.redness) score += 2;
  if (skinProfile.pigmentation) score += 2;
  if (skinProfile.wrinkles) score += 2;
  if (skinProfile.sunSensitivity === 'elevee') score += 1;
  
  if (score >= 6) return 'critique';
  if (score >= 3) return 'modéré';
  return 'léger';
};
