import { Routes, Route } from 'react-router-dom'

// import pages
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Expenses from './pages/Expenses'
import MonthlySummary from './pages/MonthlySummary'
import Navbar from "./components/Navbar";
import { useAuth } from "./hooks/useAuth";



function App() {
  const { user } = useAuth();
  return (
    <>
    {user && <Navbar />}  
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/expenses" element={<Expenses />} />
      <Route path="/summary" element={<MonthlySummary />} />
      <Route path="*" element={<div>404 - Page Not Found. <a href="/">Go to Login</a></div>} />
    </Routes>
     </>
  )
}

export default App;
