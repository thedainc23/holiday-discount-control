import {
  DiscountClass,
  OrderDiscountSelectionStrategy,
  ProductDiscountSelectionStrategy,
} from '../generated/api';


/**
  * @typedef {import("../generated/api").CartInput} RunInput
  * @typedef {import("../generated/api").CartLinesDiscountsGenerateRunResult} CartLinesDiscountsGenerateRunResult
  */

/**
  * @param {RunInput} input
  * @returns {CartLinesDiscountsGenerateRunResult}
  */


// const ALLOWED_CODE = 'BFCM';

export function cartLinesDiscountsGenerateRun(input) {
  // Outside the restriction window, don't reject any codes.
  if (!input.shop.localTime.isRestrictionActive) {
    return { operations: [] };
  }

  const codesToReject = input.enteredDiscountCodes
  .filter(({ rejectable }) => rejectable)
  .map(({ code }) => ({ code }));

  if (codesToReject.length === 0) {
    return { operations: [] };
  }

  return {
    operations: [
      {
        enteredDiscountCodesReject: {
          codes: codesToReject,
          message:
            'Discount codes cannot be applied during this promotion',
        },
      },
    ],
  };
}
