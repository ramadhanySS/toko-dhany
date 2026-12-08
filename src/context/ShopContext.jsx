import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useAuth } from "./AuthContext";

const ShopContext = createContext(null);
const EMPTY_SHOP_DATA = {
  cart: [],
  compareItems: [],
  favoriteItems: [],
};
const SHOP_STORAGE_PREFIX = "toko-dhany-shop-data:";

function getShopStorageKey(user) {
  if (!user) return null;

  const userId =
    Number.isInteger(user.id) ? String(user.id) : user.email.trim().toLowerCase();
  return `${SHOP_STORAGE_PREFIX}${encodeURIComponent(userId)}`;
}

function readShopData(storageKey) {
  if (!storageKey) return EMPTY_SHOP_DATA;

  const storedData = window.localStorage.getItem(storageKey);
  if (!storedData) return EMPTY_SHOP_DATA;

  let data;
  try {
    data = JSON.parse(storedData);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    window.localStorage.removeItem(storageKey);
    return EMPTY_SHOP_DATA;
  }

  if (!data || typeof data !== "object") {
    window.localStorage.removeItem(storageKey);
    return EMPTY_SHOP_DATA;
  }

  return {
    cart: Array.isArray(data.cart) ? data.cart : [],
    compareItems: Array.isArray(data.compareItems) ? data.compareItems : [],
    favoriteItems: Array.isArray(data.favoriteItems) ? data.favoriteItems : [],
  };
}

export function ShopProvider({ children }) {
  const { user } = useAuth();
  const activeStorageKey = getShopStorageKey(user);
  const [shopState, setShopState] = useState(() => ({
    storageKey: activeStorageKey,
    data: readShopData(activeStorageKey),
  }));
  const [cartOpen, setCartOpen] = useState(false);
  const shopData =
    shopState.storageKey === activeStorageKey
      ? shopState.data
      : EMPTY_SHOP_DATA;
  const { cart, compareItems, favoriteItems } = shopData;

  useEffect(() => {
    if (shopState.storageKey !== activeStorageKey) {
      setShopState({
        storageKey: activeStorageKey,
        data: readShopData(activeStorageKey),
      });
      setCartOpen(false);
    }
  }, [activeStorageKey, shopState.storageKey]);

  useEffect(() => {
    if (activeStorageKey && shopState.storageKey === activeStorageKey) {
      window.localStorage.setItem(
        activeStorageKey,
        JSON.stringify(shopState.data),
      );
    }
  }, [activeStorageKey, shopState]);

  const updateShopData = useCallback(
    (update) => {
      setShopState((current) => {
        const currentData =
          current.storageKey === activeStorageKey
            ? current.data
            : readShopData(activeStorageKey);

        return {
          storageKey: activeStorageKey,
          data: update(currentData),
        };
      });
    },
    [activeStorageKey],
  );

  const addToCart = useCallback(
    (product) => {
      updateShopData((data) => {
        const existingItem = data.cart.find((item) => item.id === product.id);

        if (existingItem) {
          return {
            ...data,
            cart: data.cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          };
        }

        return {
          ...data,
          cart: [...data.cart, { ...product, quantity: 1 }],
        };
      });
      setCartOpen(true);
    },
    [updateShopData],
  );

  const updateCartQuantity = useCallback(
    (productId, quantity) => {
      const nextQuantity = Math.max(1, Number(quantity) || 1);
      updateShopData((data) => ({
        ...data,
        cart: data.cart.map((item) =>
          item.id === productId ? { ...item, quantity: nextQuantity } : item,
        ),
      }));
    },
    [updateShopData],
  );

  const removeFromCart = useCallback(
    (productId) => {
      updateShopData((data) => ({
        ...data,
        cart: data.cart.filter((item) => item.id !== productId),
      }));
    },
    [updateShopData],
  );

  const clearCart = useCallback(() => {
    updateShopData((data) => ({
      ...data,
      cart: [],
    }));
  }, [updateShopData]);

  const toggleCompare = useCallback(
    (product) => {
      updateShopData((data) => ({
        ...data,
        compareItems: data.compareItems.some((item) => item.id === product.id)
          ? data.compareItems.filter((item) => item.id !== product.id)
          : [...data.compareItems, product],
      }));
    },
    [updateShopData],
  );

  const removeFromCompare = useCallback(
    (productId) => {
      updateShopData((data) => ({
        ...data,
        compareItems: data.compareItems.filter((item) => item.id !== productId),
      }));
    },
    [updateShopData],
  );

  const toggleFavorite = useCallback(
    (product) => {
      updateShopData((data) => ({
        ...data,
        favoriteItems: data.favoriteItems.some(
          (item) => item.id === product.id,
        )
          ? data.favoriteItems.filter((item) => item.id !== product.id)
          : [...data.favoriteItems, product],
      }));
    },
    [updateShopData],
  );

  const isFavorite = useCallback(
    (productId) => favoriteItems.some((item) => item.id === productId),
    [favoriteItems],
  );
  const isCompared = useCallback(
    (productId) => compareItems.some((item) => item.id === productId),
    [compareItems],
  );
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartOpen,
      compareItems,
      favoriteItems,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleCompare,
      removeFromCompare,
      toggleFavorite,
      isFavorite,
      isCompared,
      openCart,
      closeCart,
    }),
    [
      cart,
      cartCount,
      cartOpen,
      compareItems,
      favoriteItems,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      toggleCompare,
      removeFromCompare,
      toggleFavorite,
      isFavorite,
      isCompared,
      openCart,
      closeCart,
    ],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside a ShopProvider.");
  }

  return context;
}
