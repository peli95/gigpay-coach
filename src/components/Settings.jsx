import React, { useState, useEffect } from 'react'
import { Settings as SettingsIcon, Save, RotateCcw } from 'lucide-react'

const Settings = ({ onSettingsChange }) => {
  const [settings, setSettings] = useState({
    survival: 50,
    reinvest: 15,
    emergency: 25,
    flexFun: 10
  })
  const [isValid, setIsValid] = useState(true)
  const [showSaved, setShowSaved] = useState(false)

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('gigpay-settings')
    if (savedSettings) {
      const parsedSettings = JSON.parse(savedSettings)
      setSettings(parsedSettings)
      onSettingsChange(parsedSettings)
    }
  }, [])

  // Validate that percentages add up to 100%
  useEffect(() => {
    const total = settings.survival + settings.reinvest + settings.emergency + settings.flexFun
    setIsValid(Math.abs(total - 100) < 0.01) // Allow for small floating point differences
  }, [settings])

  const handleChange = (category, value) => {
    const newValue = Math.max(0, Math.min(100, parseFloat(value) || 0))
    setSettings(prev => ({
      ...prev,
      [category]: newValue
    }))
  }

  const handleSave = () => {
    if (!isValid) {
      alert('Please ensure all percentages add up to 100%')
      return
    }

    localStorage.setItem('gigpay-settings', JSON.stringify(settings))
    onSettingsChange(settings)
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  const handleReset = () => {
    const defaultSettings = {
      survival: 50,
      reinvest: 15,
      emergency: 25,
      flexFun: 10
    }
    setSettings(defaultSettings)
    localStorage.setItem('gigpay-settings', JSON.stringify(defaultSettings))
    onSettingsChange(defaultSettings)
  }

  const getTotalPercentage = () => {
    return settings.survival + settings.reinvest + settings.emergency + settings.flexFun
  }

  const getStatusColor = () => {
    const total = getTotalPercentage()
    if (Math.abs(total - 100) < 0.01) return 'text-success-600'
    if (total < 100) return 'text-warning-600'
    return 'text-danger-600'
  }

  const getStatusText = () => {
    const total = getTotalPercentage()
    if (Math.abs(total - 100) < 0.01) return 'Perfect!'
    if (total < 100) return `${(100 - total).toFixed(1)}% remaining`
    return `${(total - 100).toFixed(1)}% over budget`
  }

  const categories = [
    {
      key: 'survival',
      name: 'Survival',
      description: 'Essential expenses like rent, food, utilities',
      color: 'bg-danger-500',
      bgColor: 'bg-danger-50',
      textColor: 'text-danger-700'
    },
    {
      key: 'reinvest',
      name: 'Reinvest',
      description: 'Business growth, skills, equipment',
      color: 'bg-success-500',
      bgColor: 'bg-success-50',
      textColor: 'text-success-700'
    },
    {
      key: 'emergency',
      name: 'Emergency',
      description: 'Savings for unexpected expenses',
      color: 'bg-warning-500',
      bgColor: 'bg-warning-50',
      textColor: 'text-warning-700'
    },
    {
      key: 'flexFun',
      name: 'Flex Fun',
      description: 'Entertainment, hobbies, treats',
      color: 'bg-primary-500',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-700'
    }
  ]

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <SettingsIcon className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Budget Settings</h2>
            <p className="text-sm text-gray-600">Customize your budget allocation</p>
          </div>
        </div>
      </div>

      {/* Total Percentage Status */}
      <div className={`mb-6 p-4 rounded-lg border ${isValid ? 'bg-success-50 border-success-200' : 'bg-warning-50 border-warning-200'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Total Allocation</p>
            <p className={`text-lg font-bold ${getStatusColor()}`}>
              {getTotalPercentage().toFixed(1)}%
            </p>
          </div>
          <div className="text-right">
            <p className={`text-sm font-medium ${getStatusColor()}`}>
              {getStatusText()}
            </p>
          </div>
        </div>
      </div>

      {/* Category Settings */}
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.key} className="p-4 border border-gray-200 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 ${category.bgColor} rounded-lg flex items-center justify-center`}>
                  <div className={`w-3 h-3 ${category.color} rounded-full`}></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-600">{category.description}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={settings[category.key]}
                  onChange={(e) => handleChange(category.key, e.target.value)}
                  className="w-20 px-3 py-2 border border-gray-300 rounded-lg text-center focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  min="0"
                  max="100"
                  step="0.1"
                />
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${category.color}`}
                style={{ width: `${settings[category.key]}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-3 mt-6">
        <button
          onClick={handleSave}
          disabled={!isValid}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="w-4 h-4" />
          <span>{showSaved ? 'Saved!' : 'Save Settings'}</span>
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center space-x-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset to Default</span>
        </button>
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">💡 Tips for Customizing</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• <strong>Survival:</strong> Never go below 40% - this is your foundation</li>
          <li>• <strong>Reinvest:</strong> Aim for at least 10% to grow your business</li>
          <li>• <strong>Emergency:</strong> Build this up to 20-30% for financial security</li>
          <li>• <strong>Flex Fun:</strong> Keep at least 5% for work-life balance</li>
        </ul>
      </div>
    </div>
  )
}

export default Settings 