import React, { useState, useEffect } from 'react'
import BudgetCalculator from './components/BudgetCalculator'
import BudgetBreakdown from './components/BudgetBreakdown'
import AISuggestions from './components/AISuggestions'
import GigManager from './components/GigManager'
import Settings from './components/Settings'
import Export from './components/Export'
import { DollarSign, TrendingUp, Shield, Heart, Settings as SettingsIcon, Download } from 'lucide-react'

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

  // Load settings and gigs from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('gigpay-settings')
    if (savedSettings) {
      try {
        const parsedSettings = JSON.parse(savedSettings)
        setSettings(parsedSettings)
      } catch (error) {
        console.error('Error parsing saved settings:', error)
      }
    }

    const savedGigs = localStorage.getItem('gigpay-gigs')
    console.log('Loading saved gigs from localStorage:', savedGigs)
    if (savedGigs) {
      try {
        const parsedGigs = JSON.parse(savedGigs)
        console.log('Parsed gigs:', parsedGigs)
        setGigs(parsedGigs)
        
        // Calculate monthly income from saved gigs
        const currentMonth = new Date().getMonth()
        const currentYear = new Date().getFullYear()
        
        const monthlyIncome = parsedGigs
          .filter(gig => {
            const gigDate = new Date(gig.date)
            return gigDate.getMonth() === currentMonth && gigDate.getFullYear() === currentYear
          })
          .reduce((total, gig) => total + getValidNumber(gig.amount), 0)
        
        console.log('Calculated monthly income from saved gigs:', monthlyIncome)
        setMonthlyIncome(monthlyIncome)
        handleCalculateBudget(monthlyIncome)
      } catch (error) {
        console.error('Error parsing saved gigs:', error)
      }
    }
  }, [])

  // Recalculate budget whenever gigs or settings change
  useEffect(() => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()
    const monthlyIncome = gigs
      .filter(gig => {
        const gigDate = new Date(gig.date)
        return gigDate.getMonth() === currentMonth && gigDate.getFullYear() === currentYear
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

  const handleIncomeUpdate = (income) => {
    setMonthlyIncome(income)
    // Always calculate budget, even if income is 0
    handleCalculateBudget(income)
  }

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings)
    if (monthlyIncome > 0) {
      handleCalculateBudget(monthlyIncome)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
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
            
            {/* Navigation */}
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === 'dashboard' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setCurrentPage('gigs')}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === 'gigs' 
                    ? 'bg-primary-100 text-primary-700' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Gigs
              </button>
              <button
                onClick={() => setCurrentPage('settings')}
                className={`p-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors ${
                  currentPage === 'settings' ? 'bg-primary-100 text-primary-700' : ''
                }`}
              >
                <SettingsIcon className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentPage('export')}
                className={`p-2 rounded-lg text-gray-600 hover:text-gray-900 transition-colors ${
                  currentPage === 'export' ? 'bg-primary-100 text-primary-700' : ''
                }`}
              >
                <Download className="w-5 h-5" />
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {currentPage === 'dashboard' && (
            <>
              {/* Income Input Section */}
              <BudgetCalculator monthlyIncome={monthlyIncome} />

              {/* Budget Breakdown */}
              {budgetData && (
                <>
                  <BudgetBreakdown budgetData={budgetData} settings={settings} />
                  <AISuggestions income={budgetData.total} />
                </>
              )}
            </>
          )}

          {currentPage === 'gigs' && (
            <GigManager 
              onIncomeUpdate={handleIncomeUpdate} 
              gigs={gigs}
              setGigs={setGigs}
            />
          )}

          {currentPage === 'settings' && (
            <Settings onSettingsChange={handleSettingsChange} />
          )}

          {currentPage === 'export' && (
            <Export budgetData={budgetData} gigs={gigs} settings={settings} />
          )}
        </div>
      </main>

      {/* Footer */}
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