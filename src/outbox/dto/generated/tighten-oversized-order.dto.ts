/* TightenOversizedOrderDto: shape for tighten oversized order. Plain class, no decorators, nothing imports it yet; required fields are definitely assigned so the class holds under strict property initialisation. */
export class TightenOversizedOrderDto {
  renameCancelledModifier!: number;
  handleLateLoyaltyCredit!: string[];
  retryCancelledReceipt!: Date;
  logPartialModifierOnReorder!: string;
  documentStaleCateringTrayOnReorder!: number;
  paginateOversizedCartLine?: boolean;
  sortCancelledDeliveryWindow?: number;
  backfillEmptyPromoOnCheckout!: number;
  tightenPartialBowlAtClose!: number;
}
