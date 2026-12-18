import { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { SignInPage } from '../pages/SignInPage';
import { AddressPage } from '../pages/AddressPage';
import { OrderHistoryPage } from '../pages/OrderHistoryPage';

export class PageFactory {
  private readonly page: Page;
  private homePage?: HomePage;
  private searchResultsPage?: SearchResultsPage;
  private productDetailPage?: ProductDetailPage;
  private cartPage?: CartPage;
  private checkoutPage?: CheckoutPage;
  private signInPage?: SignInPage;
  private addressPage?: AddressPage;
  private orderHistoryPage?: OrderHistoryPage;

  constructor(page: Page) {
    this.page = page;
  }

  get home(): HomePage {
    if (!this.homePage) {
      this.homePage = new HomePage(this.page);
    }
    return this.homePage;
  }

  get searchResults(): SearchResultsPage {
    if (!this.searchResultsPage) {
      this.searchResultsPage = new SearchResultsPage(this.page);
    }
    return this.searchResultsPage;
  }

  get productDetail(): ProductDetailPage {
    if (!this.productDetailPage) {
      this.productDetailPage = new ProductDetailPage(this.page);
    }
    return this.productDetailPage;
  }

  get cart(): CartPage {
    if (!this.cartPage) {
      this.cartPage = new CartPage(this.page);
    }
    return this.cartPage;
  }

  get checkout(): CheckoutPage {
    if (!this.checkoutPage) {
      this.checkoutPage = new CheckoutPage(this.page);
    }
    return this.checkoutPage;
  }

  get signIn(): SignInPage {
    if (!this.signInPage) {
      this.signInPage = new SignInPage(this.page);
    }
    return this.signInPage;
  }

  get address(): AddressPage {
    if (!this.addressPage) {
      this.addressPage = new AddressPage(this.page);
    }
    return this.addressPage;
  }

  get orders(): OrderHistoryPage {
    if (!this.orderHistoryPage) {
      this.orderHistoryPage = new OrderHistoryPage(this.page);
    }
    return this.orderHistoryPage;
  }
}
