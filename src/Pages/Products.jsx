import React from 'react'
import { products } from '../Utilities/products'
import ProductsCard from './ProductsCard'
import btnIcon from "../assets/button-icon.png"

const Products = ({ headline }) => {
  const categories = ["Chair", "Beds", "Sofa", "Lamp"];
  const [selectedCategory, setSelectedCategory] = React.useState("Chair");
  const [visibleProducts, setVisibleProducts] = React.useState(4);

  const filterProducts = products.filter(
    (product) => product.category === selectedCategory
  );

  const loadMoreProducts = () => {
    setVisibleProducts((prev) => prev + 4);
  };

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 py-6">
      <h2 className="text-4xl font-bold text-center my-8">{headline}</h2>

      {/* category tabs */}
      <div className="bg-[#eeeeee] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-16">
        <div className="flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedCategory(category);
                setVisibleProducts(4);
              }}
              className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-[#e58411] hover:text-white transition-colors ${
                selectedCategory === category
                  ? "bg-white text-[#e58411]"
                  : "text-[#1e1e1e]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filterProducts.slice(0, visibleProducts).map((product, index) => (
          <ProductsCard key={index} product={product} />
        ))}
      </div>

      {/* load more button */}
      {visibleProducts < filterProducts.length && (
        <div className="flex justify-center items-center mt-8">
          <button
            onClick={loadMoreProducts}
            className="text-base font-semibold text-[#e58411] flex items-center gap-1 cursor-pointer"
          >
            View All
            <img src={btnIcon} alt="btn icon" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
