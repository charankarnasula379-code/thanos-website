import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Technology from './pages/Technology';
import Products from './pages/Products';
import Compare from './pages/Compare';
import ProductDetail from './pages/ProductDetail';
import CustomDroneDesign from './pages/CustomDroneDesign';
import ContractManufacturing from './pages/ContractManufacturing';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import { products } from './data/products';

const legacyProductRoutes = Object.keys(products).map((slug) => (
  <Route
    key={slug}
    path={`/product-${slug}.html`}
    element={<Navigate to={`/products/${slug}`} replace />}
  />
));

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/technology.html" element={<Navigate to="/technology" replace />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products.html" element={<Navigate to="/products" replace />} />
        <Route path="/products/compare" element={<Compare />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        {legacyProductRoutes}
        <Route path="/custom-drone-design" element={<CustomDroneDesign />} />
        <Route
          path="/custom-drone-design.html"
          element={<Navigate to="/custom-drone-design" replace />}
        />
        <Route path="/contract-manufacturing" element={<ContractManufacturing />} />
        <Route
          path="/contract-manufacturing.html"
          element={<Navigate to="/contract-manufacturing" replace />}
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/privacy-policy.html" element={<Navigate to="/privacy-policy" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
