import React, { useEffect, useState } from 'react'
import { Home, TrendingUp, Shield, Heart, PieChart } from 'lucide-react'

const safeDisplay = (val) => (typeof val === 'number' && !isNaN(val) ? val : 0)

const BudgetBreakdown = ({ budgetData = {}, settings = {} }) => {
  const [localBudget, setLocalBudget] = useState({
    survival: 0,
    reinvest: 0,
    emergency: 0,
    flexFun: 0,
    total: 0
  })

  useEffect(() => {
    setLocalBudget({
      survival: safeDisplay(budgetData.survival),
      reinvest: safeDisplay(budgetData.reinvest),
      emergency: safeDisplay(budgetData.emergency),
      flexFun: safeDisplay(budgetData.flexFun),
      total: safeDisplay(budgetData.total)
    })
  }, [budgetData])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(safeDisplay(value))
  }

  const categories = [
    {
      name: 'Survival',
      amount: localBudget.survival,
      percentage: settings.survival || 0,
      color: 'bg-danger-500',
      bgColor: 'bg-danger-50',
      textColor: 'text-danger-700',
      icon: Home,
      description: 'Essential expenses like rent, food, utilities'
    },
    {
      name: 'Reinvest',
      amount: localBudget.reinvest,
      percentage: settings.reinvest || 0,
      color: 'bg-success-500',
      bgColor: 'bg-success-50',
      textColor: 'text-success-700',
      icon: TrendingUp,
      description: 'Business growth, skills, equipment'
    },
    {
      name: 'Emergency',
      amount: localBudget.emergency,
      percentage: settings.emergency || 0,
      color: 'bg-warning-500',
      bgColor: 'bg-warning-50',
      textColor: 'text-warning-700',
      icon: Shield,
      description: 'Savings for unexpected expenses'
    },
    {
      name: 'Flex Fun',
      amount: localBudget.flexFun,
      percentage: settings.flexFun || 0,
      color: 'bg-primary-500',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-700',
      icon: Heart,
      description: 'Entertainment, hobbies, treats'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <PieChart className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Budget Breakdown</h2>
            <p className="text-sm text-gray-600">Your smart budget allocation</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(localBudget.total)}</p>
            <p className="text-sm text-gray-600">Total Monthly Budget</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((category) => (
          <div key={category.name} className="card">
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 ${category.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}>
                <category.icon className={`w-6 h-6 ${category.textColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
                  <span className="text-sm font-medium text-gray-500">{category.percentage}%</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1">
                  {formatCurrency(category.amount)}
                </p>
                <p className="text-sm text-gray-600">{category.description}</p>

                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${category.color}`}
                      style={{ width: `${category.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">💡</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Pro Tips</h3>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• <strong>Survival (50%):</strong> Keep this sacred - it's your foundation</li>
              <li>• <strong>Reinvest (15%):</strong> Use this to grow your business and skills</li>
              <li>• <strong>Emergency (25%):</strong> Build this up to 3–6 months of expenses</li>
              <li>• <strong>Flex Fun (10%):</strong> Enjoy life! This prevents burnout</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BudgetBreakdown
