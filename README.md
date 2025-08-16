[README.md](https://github.com/user-attachments/files/21815086/README.md)
# Advantage Online Shopping UI Automation Framework

## Overview

This project is an automated testing framework for the Advantage Online Shopping web application, built using **Playwright** with **TypeScript**. The framework follows the **Page Object Model (POM)** design pattern, providing comprehensive test coverage for the application's core functionalities.

##  Project Structure

```
advantage-online-shopping-ui/
├── tests/
│   ├── components/         # Reusable UI components
│   │   └── Header.ts       # Header component with navigation elements
│   ├── pages/              # Page objects
│   │   ├── CartPage.ts     # Shopping cart page interactions
│   │   ├── CheckoutPage.ts # Checkout and payment process
│   │   ├── CreateAccountPage.ts # User registration
│   │   ├── HomePage.ts     # Main landing page
│   │   ├── LoginPage.ts    # Authentication
│   │   └── ProductPage.ts  # Product details and selection
│   ├── specs/              # Test specifications
│   │   ├── create-new-account.spec.ts # Registration tests
│   │   ├── login.spec.ts   # Authentication tests
│   │   └── shopping-cart.spec.ts # Cart functionality tests
│   ├── testdata/           # Test data and generators
│   │   └── testData.ts     # User and product test data
│   └── utils/              # Utility classes
│       ├── Library.ts      # Common utility methods
│       ├── Navigation.ts   # Navigation helper
│       └── PageManager.ts  # Centralized page object management
├── playwright.config.ts    # Playwright configuration
└── package.json            # Project dependencies
```

##  Features

- **Page Object Model**: Clean separation of test logic from page interactions
- **Component-based approach**: Reusable UI components across multiple pages
- **Data-driven testing**: Dynamic test data generation with Faker.js
- **PageManager pattern**: Centralized access to all page objects
- **Test data management**: Multiple strategies for handling test data
- **Navigation utilities**: Streamlined page navigation
- **Comprehensive test coverage**: Core user journeys and edge cases

##  Setup and Installation

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn** package manager

### Installation Steps

```bash
# Clone the repository
git clone <repository-url>
cd advantage-online-shopping-ui

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

##  Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npx playwright test tests/specs/login.spec.ts

# Run tests with headed browser (visible UI)
npx playwright test --headed

# Run tests with specific browser
npx playwright test --project=chromium

# Run tests with debug mode
npx playwright test --debug

# Generate and open HTML report after test run
npx playwright test --reporter=html && npx playwright show-report
```

##  Key Test Scenarios

### User Management
- User registration with random data
- Login with valid and invalid credentials
- Password recovery

### Shopping Experience
- Browse products by category
- Search for products
- View product details
- Select product variations (color, quantity)

### Cart and Checkout
- Add products to cart
- Edit cart items (quantity, remove)
- Complete checkout process with different payment methods
- Order confirmation

##  Page Objects

| Page Object | Description |
|-------------|-------------|
| **HomePage** | Main landing page with category navigation and featured products |
| **LoginPage** | Handles user authentication with username and password |
| **CreateAccountPage** | Manages user registration with form filling |
| **ProductPage** | Displays product details and allows adding to cart with variations |
| **CartPage** | Shows cart contents with edit, remove, and checkout options |
| **CheckoutPage** | Manages payment options and order completion |

##  Utilities

### PageManager
Central access point for all page objects, simplifying test maintenance.

##  Best Practices Implemented

- **Explicit waits**: Reliable element interaction
- **Readable locators**: Semantic element selection
- **Modular design**: Easy maintenance and extension
- **Test isolation**: Independent test execution
- **Error handling**: Comprehensive failure reporting
- **Cross-browser testing**: Consistent behavior verification

## ⚙️ Configuration

The framework uses Playwright's configuration to set:

- Base URL for the application
- Browser options (headless/headed mode)
- Timeout settings
- Screenshot and video capture on failure
- Parallel test execution

##  Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
