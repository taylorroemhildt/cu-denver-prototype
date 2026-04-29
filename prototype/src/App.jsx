import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import SignIn from './pages/SignIn'
import Dashboard from './pages/Dashboard'
import AccountDetail from './pages/AccountDetail'
import TransactionHistory from './pages/TransactionHistory'
import Transfer from './pages/Transfer'
import DepositCheck from './pages/DepositCheck'
import OpenAccount from './pages/OpenAccount'
import Settings from './pages/Settings'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/accounts/:accountId" element={<AccountDetail />} />
          <Route path="/transactions" element={<TransactionHistory />} />
          <Route path="/transfer" element={<Transfer />} />
          <Route path="/deposit" element={<DepositCheck />} />
          <Route path="/open-account" element={<OpenAccount />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
