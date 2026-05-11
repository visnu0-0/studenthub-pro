# studenthubpro

A comprehensive React web application for student academic tracking and management.

## Features

✨ **studenthubpro** includes:

- **👤 Profile Management** - View and edit student information, track academic progress across semesters
- **📊 CGPA Tracking** - Calculate and monitor Cumulative Grade Point Average with detailed statistics
- **🔐 Secure Vault** - Encrypted storage for important documents and sensitive information (Demo password: 1234)
- **🧮 Calculator** - Full-featured calculator for academic calculations

## Project Structure

```
studenthub-pro/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx      # Navigation bar component
│   │   ├── Profile.jsx         # Student profile management
│   │   ├── CGPA.jsx            # CGPA tracking and display
│   │   ├── Vault.jsx           # Secure vault for documents
│   │   └── Calculator.jsx      # Built-in calculator
│   ├── styles/
│   │   ├── index.css           # Global styles
│   │   ├── App.css             # App component styles
│   │   ├── Navigation.css      # Navigation styles
│   │   ├── Profile.css         # Profile styles
│   │   ├── CGPA.css            # CGPA styles
│   │   ├── Vault.css           # Vault styles
│   │   └── Calculator.css      # Calculator styles
│   ├── App.jsx                 # Main app component
│   └── main.jsx                # React entry point
├── index.html                  # HTML template
├── package.json                # Project dependencies
├── vite.config.js             # Vite configuration
└── README.md                   # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Navigate to the project folder:**
   ```bash
   cd studenthub-pro
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
npm run preview
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **React Hooks** - State management

## Features Explained

### 📊 Profile Tab
- View student basic information
- Edit name and university standard
- Visual progress bars for each semester
- Track credits and GPA by semester

### 📈 CGPA Tab
- Circular progress indicator showing overall CGPA
- Performance percentage display
- Statistics cards (Total Credits, Average GPA, Completed Semesters)
- Detailed semester-by-semester breakdown

### 🔐 Vault Tab
- Password-protected secure storage (Demo: password is "1234")
- Add, view, and delete sensitive information
- Categorized storage with custom items
- Lock/Unlock functionality

### 🧮 Calculator Tab
- Full-featured calculator with standard operations
- Support for basic math (+, −, ×, ÷, %)
- Delete, clear, and toggle sign functions
- Decimal point support

## Customization

You can customize the application by:

1. **Modifying student data** in `App.jsx`
2. **Changing color scheme** - Update CSS variables in `src/styles/index.css`
3. **Adding new features** - Create new components in `src/components/`
4. **Updating styles** - Edit CSS files in `src/styles/`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Open source - feel free to use and modify!

## Support

For issues or feature requests, please create an issue in the project repository.

---

**Made with ❤️ by studenthubpro Team**
