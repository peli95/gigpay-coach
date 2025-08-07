# GigPay Coach - Freelancer Budgeting Dashboard

A mobile-first budgeting dashboard designed specifically for freelancers, built with React and Tailwind CSS. This application helps freelancers allocate their income across four essential categories using the proven 50/15/25/10 budgeting method.

## Features

### 📱 Mobile-First Design
- Responsive design that works perfectly on mobile devices
- Touch-friendly interface with proper spacing and sizing
- Optimized for on-the-go freelancer lifestyle

### 💰 Smart Budget Allocation
- **Survival (50%)**: Essential expenses like rent, food, utilities
- **Reinvest (15%)**: Business growth, skills, equipment
- **Emergency (25%)**: Savings for unexpected expenses
- **Flex Fun (10%)**: Entertainment, hobbies, treats
- **Customizable**: Adjust percentages in Settings to match your financial goals

### 🤖 AI-Powered Suggestions
- Personalized tips based on income level
- Dynamic recommendations for financial success
- Contextual advice for different budget categories

### 📊 Gig Management
- Add multiple gigs with client name, amount, and date
- Automatic monthly income calculation
- Persistent storage with localStorage
- Edit and delete gig entries

### ⚙️ Customizable Settings
- Adjust budget split percentages
- Real-time validation (must total 100%)
- Save custom configurations
- Reset to default values

### 📤 Export Functionality
- Export budget data as CSV for spreadsheets
- Generate professional PDF reports
- Include gig history and budget breakdown
- Automatic file naming with dates

### 🎨 Beautiful UI/UX
- Modern, clean interface with Tailwind CSS
- Intuitive navigation and user experience
- Color-coded categories for easy recognition
- Progress bars and visual indicators

## Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icons
- **Inter Font** - Clean, readable typography
- **jsPDF** - PDF generation
- **date-fns** - Date manipulation utilities

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gigpay-coach
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application

### Build for Production

```bash
npm run build
```

## Usage

### Dashboard
1. **Enter Your Income**: Input your monthly income in the calculator
2. **Calculate Budget**: Click the "Calculate Budget" button
3. **Review Breakdown**: See your budget split across four categories
4. **Get AI Tips**: Read personalized suggestions for your financial situation
5. **Follow the Plan**: Use the breakdown to guide your spending decisions

### Gig Management
1. **Add Gigs**: Navigate to the Gigs page to add your freelance work
2. **Track Income**: Enter client name, amount, and date for each gig
3. **Auto-Calculate**: Monthly income is automatically calculated from current month gigs
4. **Manage Entries**: Edit or delete gig entries as needed

### Settings
1. **Customize Budget**: Adjust the percentage split for each category
2. **Validate Totals**: Ensure percentages add up to 100%
3. **Save Settings**: Your custom configuration is automatically saved
4. **Reset Defaults**: Return to the recommended 50/15/25/10 split

### Export Data
1. **Choose Format**: Select CSV for spreadsheets or PDF for sharing
2. **Download Report**: Get a comprehensive report with budget and gig data
3. **Share Results**: Use exported files for tax purposes or client reporting

## Budget Categories Explained

### 🏠 Survival (50%)
This is your foundation - the money you need to survive. This includes:
- Rent/mortgage
- Food and groceries
- Utilities (electricity, water, internet)
- Basic transportation
- Health insurance

### 📈 Reinvest (15%)
This is your growth money - invest it back into your business:
- New equipment or software
- Online courses and certifications
- Marketing and advertising
- Professional development
- Business tools and subscriptions

### 🛡️ Emergency (25%)
This is your safety net - build it up to 3-6 months of expenses:
- Emergency savings account
- Unexpected medical expenses
- Car repairs
- Job loss protection
- Peace of mind

### ❤️ Flex Fun (10%)
This is your enjoyment money - don't skip this:
- Entertainment and dining out
- Hobbies and interests
- Travel and experiences
- Personal treats
- Work-life balance

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@gigpaycoach.com or create an issue in this repository.

---

Built with ❤️ for freelancers everywhere. 