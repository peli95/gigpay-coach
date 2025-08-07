import React, { useState, useEffect } from 'react'
import { Sparkles, Lightbulb, TrendingUp, Shield, Heart, Zap } from 'lucide-react'

const AISuggestions = ({ income }) => {
  const [suggestions, setSuggestions] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate AI processing
    setIsLoading(true)
    setTimeout(() => {
      generateSuggestions(income)
      setIsLoading(false)
    }, 1000)
  }, [income])

  const generateSuggestions = (income) => {
    const suggestions = []

    // Income-based suggestions
    if (income < 3000) {
      suggestions.push({
        type: 'warning',
        title: 'Focus on Survival First',
        message: 'With your current income, prioritize your survival budget. Consider taking on additional gigs or upskilling to increase your earning potential.',
        icon: Shield
      })
    } else if (income >= 3000 && income < 8000) {
      suggestions.push({
        type: 'success',
        title: 'Great Foundation!',
        message: 'You have a solid income base. Focus on building your emergency fund and reinvesting in your business growth.',
        icon: TrendingUp
      })
    } else {
      suggestions.push({
        type: 'primary',
        title: 'Excellent Income Level!',
        message: 'You\'re in a great position! Consider increasing your reinvestment percentage to accelerate business growth.',
        icon: Sparkles
      })
    }

    // General freelancer tips
    suggestions.push({
      type: 'info',
      title: 'Track Your Expenses',
      message: 'Use apps like Mint or YNAB to track your spending and ensure you stay within your budget categories.',
      icon: Lightbulb
    })

    // Emergency fund suggestions
    const emergencyAmount = income * 0.25
    if (emergencyAmount < 5000) {
      suggestions.push({
        type: 'warning',
        title: 'Build Your Emergency Fund',
        message: `Aim to save at least $5,000 in your emergency fund. You're currently saving $${emergencyAmount.toFixed(0)} monthly.`,
        icon: Shield
      })
    }

    // Reinvestment suggestions
    const reinvestAmount = income * 0.15
    if (reinvestAmount < 500) {
      suggestions.push({
        type: 'info',
        title: 'Boost Your Reinvestment',
        message: 'Consider increasing your reinvestment budget to accelerate your business growth and skill development.',
        icon: TrendingUp
      })
    }

    // Fun budget suggestions
    const funAmount = income * 0.1
    if (funAmount < 200) {
      suggestions.push({
        type: 'primary',
        title: 'Don\'t Forget to Have Fun!',
        message: 'Even with a tight budget, make sure to allocate some funds for enjoyment. It prevents burnout and keeps you motivated.',
        icon: Heart
      })
    }

    setSuggestions(suggestions)
  }

  const getTypeStyles = (type) => {
    const styles = {
      success: 'bg-success-50 border-success-200 text-success-800',
      warning: 'bg-warning-50 border-warning-200 text-warning-800',
      info: 'bg-primary-50 border-primary-200 text-primary-800',
      primary: 'bg-blue-50 border-blue-200 text-blue-800'
    }
    return styles[type] || styles.info
  }

  const getIconColor = (type) => {
    const colors = {
      success: 'text-success-600',
      warning: 'text-warning-600',
      info: 'text-primary-600',
      primary: 'text-blue-600'
    }
    return colors[type] || colors.info
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">AI-Powered Suggestions</h2>
          <p className="text-sm text-gray-600">Personalized tips for your financial success</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border ${getTypeStyles(suggestion.type)}`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 ${getIconColor(suggestion.type)} flex items-center justify-center flex-shrink-0`}>
                  <suggestion.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{suggestion.title}</h3>
                  <p className="text-sm">{suggestion.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-primary-50 text-primary-700 rounded-lg hover:bg-primary-100 transition-colors">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">Export Budget</span>
          </button>
          <button className="flex items-center justify-center space-x-2 px-4 py-2 bg-success-50 text-success-700 rounded-lg hover:bg-success-100 transition-colors">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Set Reminders</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default AISuggestions 