import { createContext, useContext, useState } from "react";
import { mockPosts } from "../data/mockPosts";

const MarketplaceContext = createContext();

export const MarketplaceProvider = ({ children }) => {
  const [posts, setPosts] = useState(mockPosts);
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);

  // Filtros de la Galería y Buscador del Navbar
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");
  const [freeShippingOnly, setFreeShippingOnly] = useState(false);

  const filteredPosts = posts.filter((post) => {
    const matchSearch = post.titulo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = !selectedCategory || post.categoria === selectedCategory;
    const matchMin = minPrice === "" || post.precio >= Number(minPrice);
    const matchMax = maxPrice === "" || post.precio <= Number(maxPrice);
    const matchCondition = !selectedCondition || post.estado === selectedCondition;
    const matchShipping = !freeShippingOnly || post.envio_gratis;

    return matchSearch && matchCategory && matchMin && matchMax && matchCondition && matchShipping;
  });

  const toggleFavorite = (post) => {
    const exists = favorites.some((fav) => fav.id === post.id);
    if (exists) {
      setFavorites(favorites.filter((fav) => fav.id !== post.id));
    } else {
      setFavorites([...favorites, post]);
    }
  };

  return (
    <MarketplaceContext.Provider
      value={{
        posts,
        setPosts,
        filteredPosts,
        user,
        setUser,
        favorites,
        toggleFavorite,
        cart,
        setCart,
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        selectedCondition,
        setSelectedCondition,
        freeShippingOnly,
        setFreeShippingOnly,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export const useMarketplace = () => useContext(MarketplaceContext);
