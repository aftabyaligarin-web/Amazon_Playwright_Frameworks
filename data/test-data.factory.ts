import { CheckoutInfo, PartialCheckout, SearchQuery } from '../types/test-data.types';

export function createSearchQuery(
  overrides: Partial<SearchQuery> = {}
): SearchQuery {
  return {
    term: process.env.SEARCH_TERM || 'iPhone 15',
    expectedInResult: true,
    ...overrides,
  };
}

export function createCheckoutInfo(
  overrides: PartialCheckout = {}
): CheckoutInfo {
  return {
    firstName: 'Test',
    lastName: 'User',
    postalCode: '411001',
    ...overrides,
  };
}

export const searchTerms: SearchQuery[] = [
  createSearchQuery({ term: 'iPhone 15' }),
  createSearchQuery({ term: 'wireless earbuds' }),
  createSearchQuery({ term: 'laptop' }),
];
