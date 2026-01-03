import { href } from "react-router-dom";
import CategoryItem from "../components/CategoryItem";
import { useEffect } from "react";
import FeaturedProducts from "../components/FeaturedProducts";
import {useProductStore} from "../stores/useProductStore";

const categories = [
  { href: "/bags", name: "bags", imageUrl: "/bag2.jpg" },
  { href: "/glasses", name: "glass", imageUrl: "/sun2.jpg" },
  { href: "/sandles", name: "sandal", imageUrl: "/sandle2.jpg" },
  { href: "/watches", name: "watch", imageUrl: "/w3.jpg" },
  { href: "/dresses", name: "dresses", imageUrl: "/dress.jpg" },
  { href: "/tops", name: "top", imageUrl: "/top1.jpg" },
  { href: "/earings", name: "earing", imageUrl: "/earings.jpg" },
];

const HomePage = () => {
  const { fetchFeaturedProducts, products, isLoading } = useProductStore();

  useEffect(() => {
    fetchFeaturedProducts();
  }, [fetchFeaturedProducts]);

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-center text-5xl sm:text-6xl font-bold text-emerald-400 mb-4">
          Explore Our Categories
        </h1>
        <p className="text-center text-xl text-gray-300 mb-12">
          Discover the latest trends in eco-friendly fashion
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <CategoryItem category={category} key={category.name} />
          ))}
        </div>

        {!isLoading && products.length > 0 && (
          <FeaturedProducts featuredProducts={products} />
        )}
      </div>
    </div>
  );
};
export default HomePage;
