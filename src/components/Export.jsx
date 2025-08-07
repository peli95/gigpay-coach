import React from 'react'
import { Download, FileText, FileSpreadsheet, Calendar } from 'lucide-react'
import jsPDF from 'jspdf'

const Export = ({ budgetData, gigs, settings }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const exportToCSV = () => {
    if (!budgetData) {
      alert('Please calculate a budget first')
      return
    }

    // Create CSV content
    const csvContent = [
      ['GigPay Coach - Budget Report'],
      ['Generated on:', formatDate(new Date())],
      [''],
      ['Budget Breakdown'],
      ['Category', 'Percentage', 'Amount', 'Description'],
      ['Survival', `${settings.survival}%`, formatCurrency(budgetData.survival), 'Essential expenses like rent, food, utilities'],
      ['Reinvest', `${settings.reinvest}%`, formatCurrency(budgetData.reinvest), 'Business growth, skills, equipment'],
      ['Emergency', `${settings.emergency}%`, formatCurrency(budgetData.emergency), 'Savings for unexpected expenses'],
      ['Flex Fun', `${settings.flexFun}%`, formatCurrency(budgetData.flexFun), 'Entertainment, hobbies, treats'],
      ['Total', '100%', formatCurrency(budgetData.total), 'Total monthly budget'],
      [''],
      ['Recent Gigs'],
      ['Client', 'Amount', 'Date', 'Description'],
      ...gigs
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 10)
        .map(gig => [
          gig.clientName,
          formatCurrency(gig.amount),
          formatDate(gig.date),
          gig.description || ''
        ])
    ]

    // Convert to CSV string
    const csvString = csvContent.map(row => 
      row.map(cell => `"${cell}"`).join(',')
    ).join('\n')

    // Create and download file
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `gigpay-budget-${formatDate(new Date()).replace(/,/g, '')}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const exportToPDF = () => {
    if (!budgetData) {
      alert('Please calculate a budget first')
      return
    }

    const doc = new jsPDF()
    const pageWidth = doc.internal.pageSize.getWidth()
    const margin = 20
    let yPosition = 20

    // Title
    doc.setFontSize(20)
    doc.setFont(undefined, 'bold')
    doc.text('GigPay Coach - Budget Report', pageWidth / 2, yPosition, { align: 'center' })
    yPosition += 15

    // Date
    doc.setFontSize(12)
    doc.setFont(undefined, 'normal')
    doc.text(`Generated on: ${formatDate(new Date())}`, margin, yPosition)
    yPosition += 20

    // Budget Summary
    doc.setFontSize(16)
    doc.setFont(undefined, 'bold')
    doc.text('Budget Breakdown', margin, yPosition)
    yPosition += 10

    // Budget table
    const budgetData = [
      ['Category', 'Percentage', 'Amount'],
      ['Survival', `${settings.survival}%`, formatCurrency(budgetData.survival)],
      ['Reinvest', `${settings.reinvest}%`, formatCurrency(budgetData.reinvest)],
      ['Emergency', `${settings.emergency}%`, formatCurrency(budgetData.emergency)],
      ['Flex Fun', `${settings.flexFun}%`, formatCurrency(budgetData.flexFun)],
      ['Total', '100%', formatCurrency(budgetData.total)]
    ]

    doc.setFontSize(10)
    budgetData.forEach((row, index) => {
      if (index === 0) {
        doc.setFont(undefined, 'bold')
      } else {
        doc.setFont(undefined, 'normal')
      }
      
      doc.text(row[0], margin, yPosition)
      doc.text(row[1], margin + 80, yPosition)
      doc.text(row[2], margin + 140, yPosition)
      yPosition += 8
    })

    yPosition += 15

    // Recent Gigs
    if (gigs.length > 0) {
      doc.setFontSize(16)
      doc.setFont(undefined, 'bold')
      doc.text('Recent Gigs', margin, yPosition)
      yPosition += 10

      doc.setFontSize(10)
      gigs
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 8)
        .forEach((gig, index) => {
          if (yPosition > 250) {
            doc.addPage()
            yPosition = 20
          }
          
          doc.setFont(undefined, 'bold')
          doc.text(gig.clientName, margin, yPosition)
          doc.setFont(undefined, 'normal')
          doc.text(formatCurrency(gig.amount), margin + 100, yPosition)
          doc.text(formatDate(gig.date), margin + 140, yPosition)
          yPosition += 6
          
          if (gig.description) {
            doc.setFontSize(8)
            doc.text(gig.description, margin + 10, yPosition)
            yPosition += 4
            doc.setFontSize(10)
          }
          yPosition += 4
        })
    }

    // Footer
    doc.setFontSize(8)
    doc.text('Generated by GigPay Coach - Smart budgeting for freelancers', pageWidth / 2, 280, { align: 'center' })

    // Save PDF
    doc.save(`gigpay-budget-${formatDate(new Date()).replace(/,/g, '')}.pdf`)
  }

  return (
    <div className="card">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
          <Download className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Export Budget</h2>
          <p className="text-sm text-gray-600">Download your budget data</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* CSV Export */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">CSV Export</h3>
              <p className="text-sm text-gray-600">Spreadsheet format</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Export your budget breakdown and recent gigs as a CSV file for use in Excel, Google Sheets, or other spreadsheet applications.
          </p>
          <button
            onClick={exportToCSV}
            disabled={!budgetData}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export as CSV</span>
          </button>
        </div>

        {/* PDF Export */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">PDF Export</h3>
              <p className="text-sm text-gray-600">Printable format</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Generate a professional PDF report with your budget breakdown and recent gig history for sharing or printing.
          </p>
          <button
            onClick={exportToPDF}
            disabled={!budgetData}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <FileText className="w-4 h-4" />
            <span>Export as PDF</span>
          </button>
        </div>
      </div>

      {/* Export Info */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">📊 What's Included</h4>
        <ul className="text-sm text-gray-700 space-y-1">
          <li>• Complete budget breakdown with percentages and amounts</li>
          <li>• Recent gig history (last 10 entries)</li>
          <li>• Generation date and time</li>
          <li>• Professional formatting for sharing</li>
        </ul>
      </div>

      {!budgetData && (
        <div className="mt-4 p-4 bg-warning-50 border border-warning-200 rounded-lg">
          <p className="text-sm text-warning-700">
            💡 Calculate a budget first to enable export functionality
          </p>
        </div>
      )}
    </div>
  )
}

export default Export 