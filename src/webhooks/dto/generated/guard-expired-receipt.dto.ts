/* GuardExpiredReceiptDto: shape for guard expired receipt. Plain class, no decorators, nothing imports it yet; required fields are definitely assigned so the class holds under strict property initialisation. */
export class GuardExpiredReceiptDto {
  validateStaleOrder?: string;
  backfillRegionalBowl?: string;
  normaliseLateTopping?: boolean;
  cacheOversizedTaxLineForFranchisees!: string;
  dedupeEmptyModifier?: Date;
  cacheRegionalCateringTrayForFranchisees!: number;
  trimCancelledToppingInTheQueue?: string[];
  logEmptyTicket!: Date;
}
