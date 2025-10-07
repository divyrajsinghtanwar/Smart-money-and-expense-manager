# Smart Money & Expenses Manager

A comprehensive financial management web application built with React, Tailwind CSS, Supabase backend, and OpenAI-powered AI assistant.

## 🌟 Features

### Core Financial Management
- **Dashboard Overview**: Real-time financial summary with income, expenses, and net balance
- **Transaction Management**: Add, view, and categorize income/expense transactions
- **Budget Tracking**: Create budgets by category with progress monitoring and alerts
- **Visual Analytics**: Interactive charts showing spending patterns and budget usage

### AI-Powered Intelligence
- **Financial Assistant**: OpenAI-powered chatbot for personalized financial advice
- **Spending Analysis**: AI-driven insights into spending patterns and habits
- **Budget Recommendations**: Intelligent suggestions for budget optimization
- **Real-time Calculations**: Automatic analysis based on your financial data

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices  
- **Real-time Updates**: Live synchronization of financial data
- **Secure Authentication**: User accounts with secure login/signup
- **Intuitive Interface**: Clean, modern UI built with Shadcn components

## 🏗️ Architecture

### Frontend Stack
- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS v4** - Utility-first CSS framework for rapid UI development
- **Shadcn/UI** - High-quality, accessible component library
- **Recharts** - Beautiful, composable charting library for data visualization
- **Lucide Icons** - Modern icon library for consistent UI elements

### Backend & Database
- **Supabase** - Comprehensive backend platform providing:
  - PostgreSQL database with real-time subscriptions
  - Authentication and user management
  - Edge Functions for serverless API endpoints
  - Row Level Security (RLS) for data protection

### AI Integration
- **OpenAI GPT-3.5-turbo** - Powers the intelligent financial assistant
- **Context-Aware Analysis** - AI uses your actual financial data for personalized advice
- **Natural Language Processing** - Chat interface for easy financial queries

## 📱 Application Components

### Core Pages
1. **Dashboard** (`/components/Dashboard.tsx`)
   - Financial summary cards (income, expenses, balance, transaction count)
   - Interactive pie chart showing expenses by category
   - Recent transactions list with quick overview
   - Monthly spending bar chart
   - Quick action buttons for common tasks

2. **Transactions** (`/components/Transactions.tsx`)
   - Complete transaction history with filtering
   - Add new income/expense transactions
   - Categorize transactions for better tracking
   - Edit and delete existing transactions
   - Real-time balance calculations

3. **Budgets** (`/components/Budgets.tsx`)
   - Create budgets by category and time period
   - Visual progress bars showing budget usage
   - Over-budget alerts and warnings
   - Budget vs actual spending comparisons
   - Budget summary statistics

### Advanced Features
4. **AI Assistant** (`/components/AIAssistant.tsx`)
   - Chat interface with OpenAI integration
   - Contextual financial advice based on your data
   - Quick question templates for common queries
   - Real-time analysis of spending patterns
   - Personalized budget recommendations

5. **Authentication** (`/components/AuthModal.tsx`)
   - Secure user registration and login
   - Email/password authentication via Supabase
   - User session management
   - Protected routes and data access

6. **Navigation** (`/components/Sidebar.tsx`)
   - Responsive sidebar navigation
   - User profile display
   - Clean, modern interface design

## 🚀 Getting Started

### Prerequisites
- OpenAI API key for AI assistant functionality
- Modern web browser with JavaScript enabled

### Installation & Setup

1. **Clone and Setup**
   ```bash
   # The application is ready to run in Figma Make
   # No additional installation required
   ```

2. **Configure OpenAI API Key**
   - The application will prompt you to enter your OpenAI API key
   - Get your API key from: https://platform.openai.com/api-keys
   - Enter the key when prompted during first AI assistant use

3. **Access the Application**
   - Open the application in Figma Make
   - Sign up for a new account or log in
   - Start adding transactions and creating budgets
   - Chat with the AI assistant for financial insights

## 💡 Usage Guide

### Getting Started
1. **Create Account**: Sign up with email and password
2. **Add Transactions**: Start by recording your income and expenses
3. **Set Budgets**: Create spending limits for different categories
4. **Monitor Progress**: Use the dashboard to track your financial health
5. **Get AI Advice**: Chat with the AI assistant for personalized recommendations

### Best Practices
- **Regular Updates**: Add transactions daily for accurate tracking
- **Categorize Properly**: Use consistent categories for better insights
- **Review Budgets**: Adjust budgets monthly based on spending patterns
- **AI Consultation**: Ask the AI assistant specific questions about your finances

### Sample Transactions
To get started quickly, try adding these sample transactions:
- Income: Salary $3000 (Monthly)
- Expense: Groceries $150 (Food & Dining)
- Expense: Gas $60 (Transportation)  
- Expense: Netflix $15 (Entertainment)

### Sample Budgets
Create these budgets to start tracking:
- Food & Dining: $400/month
- Transportation: $200/month
- Entertainment: $100/month

## 🔧 Technical Implementation

### Database Schema (Supabase KV Store)
```typescript
// User Profile
user:{userId}:profile = {
  id: string,
  email: string,
  name: string,
  created_at: string
}

// Transactions
user:{userId}:transaction:{transactionId} = {
  id: string,
  user_id: string,
  amount: number,
  description: string,
  category: string,
  type: 'income' | 'expense',
  created_at: string
}

// Budgets
user:{userId}:budget:{budgetId} = {
  id: string,
  user_id: string,
  category: string,
  amount: number,
  period: 'weekly' | 'monthly' | 'yearly',
  created_at: string
}
```

### API Endpoints

#### Authentication
- `POST /auth/signup` - Create new user account
- Built-in Supabase auth for login/logout

#### Transactions  
- `GET /transactions` - Fetch user transactions
- `POST /transactions` - Create new transaction
- `DELETE /transactions/:id` - Delete transaction

#### Budgets
- `GET /budgets` - Fetch user budgets  
- `POST /budgets` - Create new budget

#### AI Assistant
- `POST /ai/analyze` - Get AI analysis and recommendations

#### Dashboard
- `GET /dashboard` - Fetch comprehensive dashboard data

### Component Architecture
```
App.tsx (Main routing and state management)
├── AuthModal.tsx (User authentication)
├── Sidebar.tsx (Navigation)
├── Dashboard.tsx (Overview with charts)
├── Transactions.tsx (Transaction management)
├── Budgets.tsx (Budget tracking)
└── AIAssistant.tsx (AI chat interface)
```

## 🎨 UI/UX Features

### Design System
- **Consistent Color Palette**: Indigo primary with semantic colors
- **Responsive Grid Layout**: Adapts to all screen sizes
- **Accessible Components**: Full keyboard navigation and screen reader support
- **Smooth Animations**: Subtle transitions for better user experience

### Charts & Visualization
- **Pie Charts**: Expense distribution by category
- **Bar Charts**: Monthly spending trends
- **Progress Bars**: Budget usage indicators  
- **Interactive Tooltips**: Detailed data on hover

### Responsive Design
- **Mobile-First**: Optimized for small screens
- **Tablet Layout**: Balanced grid for medium screens
- **Desktop Experience**: Full sidebar navigation with expanded content

## 🔒 Security & Privacy

### Data Protection
- **User Isolation**: Each user's data is completely separate
- **Secure Authentication**: Industry-standard auth via Supabase
- **Environment Variables**: API keys stored securely
- **Input Validation**: All user inputs are validated and sanitized

### Privacy Considerations
- **Demo Purposes**: This application is for demonstration only
- **No PII Storage**: Minimal personal information collection
- **Financial Data**: Not suitable for production financial data
- **AI Processing**: Financial data is sent to OpenAI for analysis

## 🔧 Customization

### Adding New Categories
Edit the categories array in transaction and budget components:
```typescript
const categories = [
  'Food & Dining',
  'Transportation', 
  'Your Custom Category',
  // ... more categories
];
```

### Modifying Charts
Customize chart colors and styles in Dashboard.tsx:
```typescript
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];
```

### AI Prompt Customization
Modify the AI analysis prompt in the backend server:
```typescript
const prompt = `You are a financial advisor...`;
```

## 🐛 Troubleshooting

### Common Issues

**AI Assistant Not Working**
- Ensure OpenAI API key is correctly configured
- Check that you have transactions recorded for analysis
- Verify internet connection for API calls

**Charts Not Displaying**
- Add some transactions first to generate chart data
- Ensure transactions have proper categories assigned
- Check browser console for any JavaScript errors

**Authentication Issues**
- Clear browser cache and cookies
- Check email format is valid
- Ensure password meets minimum requirements (6 characters)

**Data Not Loading**
- Check internet connection
- Refresh the page to retry API calls
- Verify Supabase connection status

## 📈 Future Enhancements

### Planned Features
- **Recurring Transactions**: Automatic monthly bills and income
- **Goal Setting**: Savings goals with progress tracking
- **Export Functionality**: Download financial reports as PDF/CSV
- **Multi-Currency**: Support for international currencies
- **Bank Integration**: Connect real bank accounts (requires additional security)
- **Investment Tracking**: Portfolio management and performance tracking

### Technical Improvements
- **Offline Support**: Local data caching for offline usage
- **Advanced Analytics**: More sophisticated financial metrics
- **Machine Learning**: Predictive spending and income analysis
- **Mobile App**: React Native version for iOS/Android
- **Data Backup**: Automated cloud backup and restore

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! This is a demonstration project showcasing modern web development practices with AI integration.

## 📞 Support

For questions or issues with this demonstration:
- Check the troubleshooting guide above
- Review the component documentation in the code
- Ensure all prerequisites are met (OpenAI API key, etc.)

---

**Note**: This is a demonstration application built for Figma Make. It showcases modern web development practices but should not be used for managing real financial data in production environments.