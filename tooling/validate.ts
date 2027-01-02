export type Locale = "fr" | "en" | "ar";

export interface LocalizedText {
  fr: string;
  en: string;
  ar: string;
}

export interface SpaService {
  id: string;
  priceMad: number;
  durationMin: number;
  label: LocalizedText;
}

export interface SpaPromotion {
  id: string;
  active: boolean;
  discountPercent: number;
  title: LocalizedText;
}

export interface SpaValidationReport {
  ok: boolean;
  showSpecialOffers: boolean;
  errors: string[];
}

function hasAllLocales(text?: Partial<LocalizedText>): text is LocalizedText {
  if (!text) return false;
  return Boolean(text.fr?.trim() && text.en?.trim() && text.ar?.trim());
}

export function validateSpaConfig(
  services: SpaService[],
  promotions: SpaPromotion[]
): SpaValidationReport {
  const errors: string[] = [];

  for (const service of services) {
    if (!hasAllLocales(service.label)) {
      errors.push(`Service "${service.id}": traduction FR/EN/AR incomplète.`);
    }
    if (service.priceMad <= 0) {
      errors.push(`Service "${service.id}": prix invalide.`);
    }
    if (service.durationMin <= 0) {
      errors.push(`Service "${service.id}": durée invalide.`);
    }
  }

  const activePromotions: SpaPromotion[] = [];
  for (const promo of promotions) {
    if (!promo.active) continue;
    activePromotions.push(promo);

    if (!hasAllLocales(promo.title)) {
      errors.push(`Promo "${promo.id}": traduction FR/EN/AR incomplète.`);
    }
    if (promo.discountPercent <= 0 || promo.discountPercent > 90) {
      errors.push(`Promo "${promo.id}": remise hors plage (1-90%).`);
    }
  }

  return {
    ok: errors.length === 0,
    showSpecialOffers: activePromotions.length > 0,
    errors,
  };
}
