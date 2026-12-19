// This file stores shared test data for the automation suite.
// Keep reusable values such as search terms, product names, and expected text here.
// Using centralized data makes tests easier to read, update, and maintain.

export const productData = {
  searchTerm: process.env.SEARCH_TERM || 'iPhone 15',
  searchTerms: ['iPhone 15', 'wireless earbuds', 'laptop'],
};
