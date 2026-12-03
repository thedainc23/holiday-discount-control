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

export function cartLinesDiscountsGenerateRun(input) {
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
          message: 'Discount codes cannot be applied during this promotion.',
        },
      },
    ],
  };
}
