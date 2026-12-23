/** ₹ formatting with Indian digit grouping, from integer paise. */
export function formatINR(paise: number): string {
  const rupees = paise / 100;
  return '₹' + rupees.toLocaleString('en-IN', { minimumFractionDigits: rupees % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

/**
 * Delivery charge for an order.
 * feePaise: flat charge per order (0 = free delivery).
 * freeMinPaise: orders at or above this subtotal ship free (0 = no free-delivery threshold).
 */
export function shippingFor(subtotalPaise: number, freeMinPaise: number, feePaise: number): number {
  if (feePaise <= 0) return 0;
  return freeMinPaise > 0 && subtotalPaise >= freeMinPaise ? 0 : feePaise;
}

export const HOME_STATE = 'Tamil Nadu';

/** Per-order delivery fee by destination state (D55): one rate inside Tamil Nadu, another for the rest of India. */
export function deliveryFeeForState(state: string, homeFeePaise: number, otherFeePaise: number): number {
  return state === HOME_STATE ? homeFeePaise : otherFeePaise;
}

/**
 * PIN codes beginning 60–64 belong to Tamil Nadu (and Puducherry's Puducherry/Karaikal areas).
 * Returns an error message when the PIN code clearly doesn't match the chosen state, otherwise null.
 */
export function pincodeStateMismatch(state: string, pincode: string): string | null {
  const tnRange = /^6[0-4]/.test(pincode);
  if (state === HOME_STATE && !tnRange) return 'This PIN code is not in Tamil Nadu. Please check the state or PIN code.';
  if (tnRange && state !== HOME_STATE && state !== 'Puducherry') return 'This PIN code is in Tamil Nadu. Please choose Tamil Nadu as the state.';
  return null;
}

export function orderLabel(number: number): string {
  return `VK-${number}`;
}
