import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Home, BarChart } from 'lucide-react';
import FaceRecognition from './components/FaceRecognition';
import AttendanceStats from './components/AttendanceStats';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 to-purple-900">
        <nav className="bg-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between h-16">
              <div className="flex space-x-8">
                <Link
                  to="/"
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Reconocimiento
                </Link>
                <Link
                  to="/stats"
                  className="flex items-center px-3 py-2 text-gray-700 hover:text-blue-600"
                >
                  <BarChart className="w-5 h-5 mr-2" />
                  Estadísticas
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<FaceRecognition />} />
          <Route path="/stats" element={<AttendanceStats />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;