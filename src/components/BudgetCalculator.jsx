import React from 'react'
import { Calculator } from 'lucide-react'

const BudgetCalculator = ({ monthlyIncome = 0 }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
          <Calculator className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Income Overview</h2>
          <p className="text-sm text-gray-600">Your budget is based on the sum of all gig entries</p>
        </div>
      </div>

      <div className="mb-6 p-4 bg-success-50 border border-success-200 rounded-lg">
        <div className="text-center">
          <p className="text-2xl font-bold text-success-700">{formatCurrency(monthlyIncome)}</p>
          <p className="text-sm text-success-600">Current Monthly Income from Gigs</p>
          <p className="text-xs text-success-500 mt-1">Add or remove gigs to update your budget</p>
        </div>
      </div>
    </div>
  )
}

export default BudgetCalculator 