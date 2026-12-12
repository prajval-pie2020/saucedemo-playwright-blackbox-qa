export interface CustomerIdentity {
  firstName: string;
  lastName: string;
  postalCode: string;
}

const FORBIDDEN_PII_MARKERS = ['@gmail.com', '@yahoo.com', '@outlook.com', 'real_', 'prod_'];

export function createSyntheticCustomer(seed = Date.now()): CustomerIdentity {
  const suffix = String(seed).slice(-4);
  const identity: CustomerIdentity = {
    firstName: `TestBuyer${suffix}`,
    lastName: `SyntheticQA`,
    postalCode: `90${suffix.slice(0, 3)}`,
  };

  const serialized = JSON.stringify(identity).toLowerCase();
  for (const marker of FORBIDDEN_PII_MARKERS) {
    if (serialized.includes(marker)) {
      throw new Error(`Synthetic data guard blocked forbidden marker: ${marker}`);
    }
  }

  return identity;
}
