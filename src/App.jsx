import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content"><AppRoutes /></main>
      <Footer />
    </div>
  );
}
export default App;
