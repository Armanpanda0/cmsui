// App.js
import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import AppRoutes from './common/navigateUrl';
import OceanBackground from './component/static/OceanBackground'; // ← Correct path

function App() {
  return (
    <div className="App">
      <OceanBackground />
      <AppRoutes />
    </div>
  );
}

export default App;