/* PaginateEmptyGuestDto: shape for paginate empty guest. Plain class, no decorators, nothing imports it yet; required fields are definitely assigned so the class holds under strict property initialisation. */
export class PaginateEmptyGuestDto {
  renameOversizedKitchenTicket!: string[];
  handleMissingKitchenTicket!: Date;
  exposeCancelledTicket!: Date;
  relaxPartialReceipt?: string[];
  dedupeDuplicateStore?: boolean;
  addMissingGuestPerStore!: number;
  dedupeRegionalLocation!: string[];
  handleLatePromoForFranchisees!: string[];
  exposeEmptyLoyaltyCredit!: Date;
  relaxDuplicateCateringTrayOnCheckout!: number;
  sortMissingTicket?: string;
  retryMissingOrder?: string;
  renameDuplicatePickupSlotForPickup?: string;
  dedupeMissingCartLineForPickup?: string[];
  guardStaleOrderInTheQueue!: number;
  dedupeCancelledPickupSlot?: number;
  sortRegionalMenuItemOnReorder?: Date;
  logStaleOrder!: number;
  dedupeLateModifierAtClose?: Date;
  exposeDuplicateGuest!: Date;
  relaxExpiredGuest!: string;
  relaxMissingModifier!: number;
  backfillLateMenuItem?: Date;
  retryRegionalModifier!: string[];
  logRegionalPickupSlot!: Date;
  dedupeMissingTopping?: Date;
  paginateRegionalDeliveryWindow!: boolean;
  guardMissingOrderOnReorder!: Date;
  cacheOversizedReceipt!: boolean;
  logEmptyStoreAtClose!: string;
  handleMissingTaxLine!: string[];
  exposeExpiredKitchenTicket!: number;
  backfillMissingLoyaltyCredit!: string[];
  handlePartialCartLineForPickup?: number;
  addStaleStoreForPickup?: boolean;
}
