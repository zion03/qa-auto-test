export interface Product {
  name: string;
  /** Price as displayed, e.g. "$29.99". */
  price: string;
  /** Used in data-test ids: add-to-cart-<slug>, remove-<slug>. */
  slug: string;
}

/** Expected catalog, from specs/ui/catalog.md. */
export const products = {
  backpack: { name: 'Sauce Labs Backpack', price: '$29.99', slug: 'sauce-labs-backpack' },
  bikeLight: { name: 'Sauce Labs Bike Light', price: '$9.99', slug: 'sauce-labs-bike-light' },
  boltTShirt: { name: 'Sauce Labs Bolt T-Shirt', price: '$15.99', slug: 'sauce-labs-bolt-t-shirt' },
  fleeceJacket: { name: 'Sauce Labs Fleece Jacket', price: '$49.99', slug: 'sauce-labs-fleece-jacket' },
  onesie: { name: 'Sauce Labs Onesie', price: '$7.99', slug: 'sauce-labs-onesie' },
  redTShirt: { name: 'Test.allTheThings() T-Shirt (Red)', price: '$15.99', slug: 'test.allthethings()-t-shirt-(red)' },
} as const satisfies Record<string, Product>;

export const allProducts: Product[] = Object.values(products);
