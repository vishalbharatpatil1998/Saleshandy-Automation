Saleshandy Automation Testing Framework

1. Project Overview & Tech Stack
An end-to-end (E2E) automation testing framework built using Playwright and TypeScript, following
the Page Object Model (POM) design pattern to automate user onboarding and signup workflows on
Saleshandy.

Tech Stack Components:
Language: TypeScript
Automation Tool: Playwright
Design Pattern: Page Object Model (POM)
Test Runner: Playwright Test Runner

2. Project Structure
The framework is structured logically to separate test scripts, page representations, and configuration
utilities:
Saleshandy-Automation/
├── e2e/ # Default E2E test examples
├── pages/ # Page Object classes (POM)
│ ├── OnboardingPage.ts # Handles dynamic onboarding flows
│ └── SignupPage.ts # Handles user registration and inputs
├── tests/ # Test specification files
│ └── signup.spec.ts # Parameterized tests for various account types
├── utils/ # Helper files and global configurations
│ └── global-setup.ts # Handles pre-test setups and session states
├── playwright.config.ts # Playwright configuration file
├── package.json # Project dependencies and scripts
└── README.md # Project documentation
Comprehensive End-to-End (E2E) Automation Documentation & Setup Guide



3. Prerequisites & Setup
Prerequisites:
Node.js: Latest LTS version recommended
Visual Studio Code: Preferred code editor
Installation & Setup Commands:
Clone the repository:
git clone <your-repository-url>
cd Saleshandy-Automation
Install dependencies:
npm install
Install Playwright browsers:
npx playwright install

4. Running Tests
Run all tests (Headless mode):
npx playwright test
Run tests with browser UI visible (Headed mode):
npx playwright test --headed
Run tests using Playwright Interactive UI Mode:
npx playwright test --ui
Run a specific test file:
npx playwright test tests/signup.spec.ts


5. Key Features

Dynamic Email Generation: Uses timestamp logic ( Date.now() ) to generate unique email
IDs on every test run, preventing duplicate account registration issues.

Parameterized Testing: Validates multiple user account types (Personal Use, Business, and
Client) dynamically within a single test suite.

Robust Locators: Built using Playwright's recommended role-based and semantic locators for
high test stability.

Author: Vishal Patil