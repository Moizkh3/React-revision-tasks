import Student from "./components/features/StudentCard";
import ThemeToggle from "./components/ui/BB8Toggle";
import Counter from "./components/features/Counter"
import SignupForm from "./components/auth/SignupForm"
import Todo from "./components/features/Todo";
import Layout from "./components/layout/Layout";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import Main from "./components/layout/Main";
import Footer from "./components/layout/Footer";
import ProductCard from "./components/features/ProductCard";
import JokeGenerator from "./components/features/JokeGenerator";
import PortfolioApp from "./components/portfolio/PortfolioApp";
import ThemeDemo from "./components/theme/ThemeDemo";
import MultiStyleDemo from "./components/styling/MultiStyleDemo";
import DashboardMain from "./dashboard/DashboardMain";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./dashboard/context/AuthContext";

const student = [
  {
    name: "Moiz Khatri",
    roll: "BSE-22S-072",
    batch: "2022",
    favoriteLanguage: "JavaScript",
  },
  {
    name: "Rayan Tariq",
    roll: "BSE-22S-087",
    batch: "2022",
    favoriteLanguage: "Python",
  },
  {
    name: "Zaid Firasat",
    roll: "NSE-22s-054",
    batch: "2022",
    favoriteLanguage: "Arabic",
  },
];



import { useState, useEffect } from 'react';

// ... (previous imports remain the same)

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <ThemeProvider>
      <AuthProvider>
        <div>
          <div className="flex flex-wrap gap-6 p-6">
            {student.map((student, index) => (
              <Student
                key={index}
                name={student.name}
                roll={student.roll}
                batch={student.batch}
                favoriteLanguage={student.favoriteLanguage}
                theme="light"
              />
            ))}
          </div>
          <Counter />
          <SignupForm />
          <Todo />


          <Layout>
            <Header />
            <Sidebar />
            <Main>

              <div className="w-full max-w-6xl mt-24 px-4">
                <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
                  Why Choose Us?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center p-6 rounded-lg bg-white shadow-sm border border-gray-200">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Fast Performance</h3>
                    <p className="text-gray-600">Lightning-fast load times and optimized for speed.</p>
                  </div>

                  <div className="text-center p-6 rounded-lg bg-white shadow-sm border border-gray-200">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Secure & Safe</h3>
                    <p className="text-gray-600">Enterprise-grade security to protect your data.</p>
                  </div>

                  <div className="text-center p-6 rounded-lg bg-white shadow-sm border border-gray-200">
                    <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Easy to Use</h3>
                    <p className="text-gray-600">Intuitive interface designed for everyone.</p>
                  </div>
                </div>
              </div>


              <div className="w-full bg-indigo-600 text-white py-16 px-4 mt-24">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold mb-2">10K+</div>
                    <div className="text-indigo-200">Active Users</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">50K+</div>
                    <div className="text-indigo-200">Projects Created</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">99.9%</div>
                    <div className="text-indigo-200">Uptime</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <div className="text-indigo-200">Support</div>
                  </div>
                </div>
              </div>
            </Main>
            <Footer />
          </Layout>


          <div className="w-full bg-gray-50 py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">
                Our Products
              </h2>
              {loading && <p className="text-center text-lg">Loading products...</p>}
              {error && <p className="text-center text-red-500 text-lg">Error: {error}</p>}
              {!loading && !error && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                  {products.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      title={product.title}
                      price={product.price}
                      image={product.image}
                      description={product.description}
                      inStock={index !== 0}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          <JokeGenerator />

          <div className="w-full max-w-7xl mx-auto py-20 px-4 space-y-20">
            <PortfolioApp />
            <ThemeDemo />
            <MultiStyleDemo />

            <div className="pt-20 border-t border-slate-100">
              <DashboardMain />
            </div>
          </div>
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
