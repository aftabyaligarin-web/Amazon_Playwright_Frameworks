export interface SearchQuery {
  term: string;
  expectedInResult?: boolean;
}

export interface ProductResult {
  title: string;
  price?: string;
  visible: boolean;
}

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export interface UserCredentials {
  username: string;
  password: string;
}

export type SortOrder = 'az' | 'za' | 'lohi' | 'hilo';

export type ApiResult<T> = {
  data: T;
  status: number;
  ok: boolean;
};

export type PartialCheckout = Partial<CheckoutInfo>;
