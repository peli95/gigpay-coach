import React, { useState, useEffect } from 'react'
import BudgetCalculator from './components/BudgetCalculator'
import BudgetBreakdown from './components/BudgetBreakdown'
import AISuggestions from './components/AISuggestions'
import GigManager from './components/GigManager'
import Settings from './components/Settings'
import Export from './components/Export'
import { DollarSign, Settings as SettingsIcon, Download } from 'lucide-react'

function getValidNumber(val) {
  const n = parseFloat(val)
  return isNaN(n) ? 0 : n
}

function App() {
  const [budgetData, setBudgetData] = useState(null)
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [settings, setSettings] = useState({
    survival: 50,
    reinvest: 15,
    emergency: 25,
    flexFun: 10
  })
  const [gigs, setGigs] = useState([])
  const [monthlyIncome, setMonthlyIncome] = useState(0)

  useEffect(() => {
    const savedSettings = localStorage.getItem('gigpay-settings')
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings))
      } catch (e) {
        console.error('Invalid settings:', e)
      }
    }

    const savedGigs = localStorage.getItem('gigpay-gigs')
    if (savedGigs) {
      try {
        const parsedGigs = JSON.parse(savedGigs)
        setGigs(parsedGigs)
      } catch (e) {
        console.error('Invalid gigs:', e)
      }
    }
  }, [])

  useEffect(() => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const monthlyIncome = gigs
      .filter(gig => {
        const date = new Date(gig.date)
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear
      })
      .reduce((total, gig) => total + getValidNumber(gig.amount), 0)

    setMonthlyIncome(monthlyIncome)
    handleCalculateBudget(monthlyIncome)
  }, [gigs, settings])

  const handleCalculateBudget = (income) => {
    const safeIncome = getValidNumber(income)
    const budget = {
      total: safeIncome,
      survival: safeIncome * (getValidNumber(settings.survival) / 100),
      reinvest: safeIncome * (getValidNumber(settings.reinvest) / 100),
      emergency: safeIncome * (getValidNumber(settings.emergency) / 100),
      flexFun: safeIncome * (getValidNumber(settings.flexFun) / 100)
    }
    setBudgetData(budget)
  }

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">GigPay Coach</h1>
                <p className="text-sm text-gray-600">Smart budgeting for freelancers</p>
              </div>
            </div>

            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === 'dashboard' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentPage('gigs')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === 'gigs' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Gigs
              </button>
              <button
                onClick={() => setCurrentPage('settings')}
                className={`p-2 rounded-lg transition-colors ${
                  currentPage === 'settings' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <SettingsIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentPage('export')}
                className={`p-2 rounded-lg transition-colors ${
                  currentPage === 'export' ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Download className="w-5 h-5" />
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {currentPage === 'dashboard' && (
            <>
              <BudgetCalculator monthlyIncome={monthlyIncome} />
              {budgetData && (
                <>
                  <BudgetBreakdown budgetData={budgetData} settings={settings} />
                  <AISuggestions income={budgetData.total} />
                </>
              )}
            </>
          )}

          {currentPage === 'gigs' && (
            <GigManager gigs={gigs} setGigs={setGigs} onIncomeUpdate={setMonthlyIncome} />
          )}

          {currentPage === 'settings' && (
            <Settings onSettingsChange={handleSettingsChange} />
          )}

          {currentPage === 'export' && (
            <Export budgetData={budgetData} gigs={gigs} settings={settings} />
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <p className="text-center text-sm text-gray-600">
            © 2024 GigPay Coach. Built for freelancers, by freelancers.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
