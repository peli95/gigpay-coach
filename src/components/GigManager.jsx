import React, { useState, useEffect } from 'react'
import { Plus, Calendar, User, DollarSign, Trash2, Edit } from 'lucide-react'
import { format, parseISO } from 'date-fns'

const safeParse = (val) => {
  const n = parseFloat(val)
  return isNaN(n) ? 0 : n
}

const GigManager = ({ onIncomeUpdate, gigs, setGigs }) => {
  const [showForm, setShowForm] = useState(false)
  const [editingGig, setEditingGig] = useState(null)
  const [formData, setFormData] = useState({
    clientName: '',
    amount: '',
    date: format(new Date(), 'yyyy-MM-dd'),
    description: ''
  })

  // Calculate monthly income
  const calculateMonthlyIncome = (gigList) => {
    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    return gigList
      .filter(gig => {
        const gigDate = new Date(gig.date)
        return gigDate.getMonth() === currentMonth && gigDate.getFullYear() === currentYear
      })
      .reduce((total, gig) => total + safeParse(gig.amount), 0)
  }

  // Sync localStorage and update income whenever gigs change
  useEffect(() => {
    localStorage.setItem('gigpay-gigs', JSON.stringify(gigs))
    const income = calculateMonthlyIncome(gigs)
    onIncomeUpdate(income)
  }, [gigs])

  // Load gigs if not present
  useEffect(() => {
    if (!gigs || gigs.length === 0) {
      const saved = localStorage.getItem('gigpay-gigs')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          setGigs(parsed)
        } catch (err) {
          console.error('Failed to parse saved gigs:', err)
        }
      }
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()

    const { clientName, amount, date } = formData
    if (!clientName || !amount || !date) {
      alert('Fill all required fields.')
      return
    }

    const newGig = {
      id: editingGig ? editingGig.id : Date.now(),
      ...formData,
      amount: safeParse(formData.amount)
    }

    const updatedGigs = editingGig
      ? gigs.map(g => g.id === editingGig.id ? newGig : g)
      : [...gigs, newGig]

    setGigs(updatedGigs)
    setShowForm(false)
    setEditingGig(null)
    setFormData({
      clientName: '',
      amount: '',
      date: format(new Date(), 'yyyy-MM-dd'),
      description: ''
    })
  }

  const handleEdit = (gig) => {
    setEditingGig(gig)
    setFormData({
      clientName: gig.clientName,
      amount: gig.amount.toString(),
      date: gig.date,
      description: gig.description || ''
    })
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this gig?')) {
      setGigs(gigs.filter(g => g.id !== id))
    }
  }

  const formatCurrency = (val) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(val)

  const currentMonthIncome = calculateMonthlyIncome(gigs)

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Gig Manager</h2>
            <p className="text-sm text-gray-600">Track your freelance income</p>
          </div>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Gig</span>
        </button>
      </div>

      {/* Monthly Income Summary */}
      <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-4 mb-6 text-center">
        <p className="text-2xl font-bold text-gray-900">{formatCurrency(currentMonthIncome)}</p>
        <p className="text-sm text-gray-600">Total Income This Month</p>
      </div>

      {/* Form */}
      {showForm && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-4">{editingGig ? 'Edit Gig' : 'Add New Gig'}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Client */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Client Name *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="input-field pl-10"
                    placeholder="Client name"
                    required
                  />
                </div>
              </div>
              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <DollarSign className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="input-field pl-10"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>
              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input
                  type="text"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field"
                  placeholder="Optional notes"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button type="submit" className="btn-primary flex-1">
                {editingGig ? 'Update Gig' : 'Add Gig'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingGig(null)
                  setFormData({
                    clientName: '',
                    amount: '',
                    date: format(new Date(), 'yyyy-MM-dd'),
                    description: ''
                  })
                }}
                className="px-4 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Gig List */}
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">Recent Gigs</h3>
        {gigs.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <DollarSign className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>No gigs added yet. Add your first gig to get started!</p>
          </div>
        ) : (
          gigs
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 10)
            .map((gig) => (
              <div key={gig.id} className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium text-gray-900">{gig.clientName}</h4>
                    <span className="font-semibold text-gray-900">{formatCurrency(gig.amount)}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>{format(parseISO(gig.date), 'MMM dd, yyyy')}</span>
                    {gig.description && <span>• {gig.description}</span>}
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button onClick={() => handleEdit(gig)} className="p-2 text-gray-400 hover:text-primary-600">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(gig.id)} className="p-2 text-gray-400 hover:text-danger-600">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  )
}

export default GigManager
