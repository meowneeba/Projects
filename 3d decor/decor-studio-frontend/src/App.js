import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import SelectCategory from './pages/SelectCategory'
import SelectTheme from './pages/SelectTheme'
import SelectColorScheme from './pages/SelectColorScheme'
import SelectSize from './pages/SelectSize'
import Templates from './pages/Templates'
import Subscription from './pages/Subscription'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AddTemplate from './pages/AddTemplate'
import EditTemplate from './pages/EditTemplate'
import DecorStudio from './pages/DecorStudio'
import Profile from './pages/Profile'
import Terms from './pages/Terms'
import HowItWorks from './pages/HowItWorks'
import Plans from './pages/Plans';
import Payment from './pages/Payment';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/howitworks" element={<HowItWorks />} />
        <Route path="/plans" element={<Plans />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/category" element={<SelectCategory />} />
          <Route path="/theme" element={<SelectTheme />} />
          <Route path="/colorscheme" element={<SelectColorScheme />} />
          <Route path="/size" element={<SelectSize />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/studio" element={<DecorStudio />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/add" element={<AddTemplate />} />
          <Route path="/admin/edit/:id" element={<EditTemplate />} />
          <Route path="/payment" element={<Payment />} />
        </Route>
      </Routes>
      <Footer />
    </>
  )
}

