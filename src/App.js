import Header from "./Header";
import Footer from "./Footer";
import ProductCard from './ProductCard';
import "./ProductCard.css";



function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1">
      </div>
      <ProductCard />
      <Footer />
    </div>
  );
}

export default App;
