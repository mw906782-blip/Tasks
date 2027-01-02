import Productcard from "./Productcard";
const Productlist = ({ products, handleAddToCart }) => <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{products.map((product) => <Productcard key={product.id} product={product} handleAddtoCart={handleAddToCart} />)}</div>;
export default Productlist;
