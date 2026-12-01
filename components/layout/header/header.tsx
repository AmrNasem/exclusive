import NavLinks from "./nav-links";
import PreHeader from "./pre-header";
import SearchBar from "./search-bar";
import CartNavigator from "./cart-navigator";
import WishlistNavigator from "./wishlist-navigator";
import LogoLink from "./logo-link";
import UserAvatar from "./user-avatar";

export function SiteHeader() {

  return (
    <header className="bg-white text-[#202c46]">
      <PreHeader />
      <div className="border-b border-grey-border">
        <div className="flex container items-center justify-between gap-5 py-4">
          <LogoLink />

          <NavLinks />

          <div className="flex items-center gap-3 sm:gap-4">
            <SearchBar />
            <WishlistNavigator />

            <CartNavigator />
            <UserAvatar />
          </div>
        </div>
      </div>
    </header>
  );
}
