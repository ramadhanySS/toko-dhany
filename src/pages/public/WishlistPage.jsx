import AppLink from "../../components/common/AppLink";
import PageBanner from "../../components/common/PageBanner";
import ShopProductGrid from "../../components/shop/ShopProductGrid";
import ShopBenefits from "../../components/shop/ShopBenefits";
import { useShop } from "../../context/ShopContext";

export default function WishlistPage() {
  const { favoriteItems } = useShop();

  return (
    <div className="wishlist-page">
      <PageBanner title="Wishlist" />
      <section className="shop-listing" aria-label="Favorite products">
        {favoriteItems.length === 0 ? (
          <div className="cart-empty">
            <h2>Your wishlist is empty</h2>
            <AppLink className="shop-primary-button" to="/shop">
              Browse Products
            </AppLink>
          </div>
        ) : (
          <ShopProductGrid products={favoriteItems} viewMode="grid" />
        )}
      </section>
      <ShopBenefits />
    </div>
  );
}
