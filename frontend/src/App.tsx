import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { DashboardPage } from './pages/DashboardPage';
import { MenuPage } from './pages/MenuPage';
import { ManagePage } from './pages/ManagePage';

function App() {
  return (
    <BrowserRouter>
      <div className="texture-bg min-h-screen relative">
        <div className="relative z-10">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/manage" element={<ManagePage />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
