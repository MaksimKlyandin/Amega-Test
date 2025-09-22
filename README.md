# Fundix.pro Cypress Tests

This repository contains automated tests for the Fundix.pro website using Cypress.

## Getting Started

### Prerequisites

- Node.js (v12 or higher)
- npm (v6 or higher)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

## Running Tests

You can run the tests using the following commands:

### Open Cypress Test Runner
```bash
npm run cypress:open
```

### Run All Tests Headlessly
```bash
npm run cypress:run
```

### Run Specific Test File
```bash
npx cypress run --spec "cypress/e2e/fundix/[filename].cy.js"
```

## Test Files Overview

The test suite contains the following test files:

### 1. Cookie Tests (`cookie.cy.js`)
Tests related to cookie consent functionality:
- **COOKIE-01**: Cookie Consent Banner Display
- **COOKIE-02**: Cookie window closes after "Deny all" button
- **COOKIE-03**: Cookie window closes after "Allow cookies" button
- **COOKIE-04**: Cookie policy link is correct

### 2. FAQ Tests (`faq.cy.js`)
Tests related to FAQ block visibility and Show more button behavior:
- **TC-FAQ-00-DisplayBlock**: Display of FAQ block
- **TC-FAQ-00-ShowMore-FirstClick**: Check first click of Show more button
- **TC-FAQ-00-ShowMore-SecondClick**: Check second click of Show more button

FAQ Expand/Collapse Tests
Tests related to expand/collapse functionality of individual FAQ items:
- **TC-FAQ-01-ExpandCollapse-01**: How do I get started?
- **TC-FAQ-01-ExpandCollapse-02**: Are there any hidden rules or strategies?
- **TC-FAQ-01-ExpandCollapse-03**: I reached my profit target earlier - can I become funded right away?
- **TC-FAQ-01-ExpandCollapse-04**: What happens if I don’t pass the internship?
- **TC-FAQ-01-ExpandCollapse-05**: Is trading available on weekends?
- **TC-FAQ-01-ExpandCollapse-06**: Is holding available on weekends?
- **TC-FAQ-01-ExpandCollapse-07**: When do I receive my payout?
- **TC-FAQ-01-ExpandCollapse-08**: What is the withdrawal process?
- **TC-FAQ-01-ExpandCollapse-09**: How is the maximum drawdown calculated?
- **TC-FAQ-01-ExpandCollapse-10**: How is the weekly drawdown calculated during internship?
- **TC-FAQ-01-ExpandCollapse-11**: Do you have a scaling program?
- **TC-FAQ-01-ExpandCollapse-12**: Do I need to invest any money?
- **TC-FAQ-01-ExpandCollapse-13**: During what hours can I trade?

FAQ Content Verification Tests 
Tests verifying correctness and consistency of FAQ content:
- **TC-FAQ-02-ContentVerification-01**: How do I get started?
- **TC-FAQ-02-ContentVerification-02**: Are there any hidden rules or strategies?
- **TC-FAQ-02-ContentVerification-03**: I reached my profit target earlier - can I become funded right away?
- **TC-FAQ-02-ContentVerification-04**: What happens if I don’t pass the internship?
- **TC-FAQ-02-ContentVerification-05**: Is trading available on weekends?
- **TC-FAQ-02-ContentVerification-06**: Is holding available on weekends?
- **TC-FAQ-02-ContentVerification-07**: When do I receive my payout?
- **TC-FAQ-02-ContentVerification-08**: What is the withdrawal process?
- **TC-FAQ-02-ContentVerification-09**: How is the maximum drawdown calculated?
- **TC-FAQ-02-ContentVerification-10**: How is the weekly drawdown calculated during internship?
- **TC-FAQ-02-ContentVerification-11**: Do you have a scaling program?
- **TC-FAQ-02-ContentVerification-12**: Do I need to invest any money?
- **TC-FAQ-02-ContentVerification-13**: During what hours can I trade?

### 3. Header Tests (`header.cy.js`)
Tests related to website header functionality:
- **HEADER-01**: Header Elements Display
- **HEADER-02**: Logo Navigation
- **HEADER-03**: "Home" Menu Item Navigation
- **HEADER-04**: "How it works" Menu Item Navigation
- **HEADER-05**: "Why us" Menu Item Navigation
- **HEADER-06**: "FAQ" Menu Item Navigation
- **HEADER-07**: "Get funded" Button Check
- **HEADER-08**: Sticky Header on Scroll Down

### 4. Footer Tests (`footer.cy.js`)
Tests related to website footer functionality:
- **FOOTER-01**: Footer Elements Display
- **FOOTER-02**: Logo Navigation
- **FOOTER-03**: "Home" Menu Item Navigation
- **FOOTER-04**: "How it works" Menu Item Navigation
- **FOOTER-05**: "Why us" Menu Item Navigation
- **FOOTER-06**: "FAQ" Menu Item Navigation
- **FOOTER-07**: "Legal documents" Menu Item Navigation
- **FOOTER-08**: Get it on Google play" Button Navigation
- **FOOTER-09**: Legal Information and Copyright Text Display

### 5. Body Tests (`body.cy.js`)
Tests related to main body content:
- **BODY-01** to **BODY-08**: Various body content tests
- **BODY-01**: Top Section. Google play button check
- **BODY-02**: Top section. Benefits Cards Check
- **BODY-03**: Top section. Key Metrics Cards Check
- **BODY-04**: "Prove. Trade. Earn." Section Check'
- **BODY-05**: Internship Conditions Check
- **BODY-06**: Funded Account Terms Check
- **BODY-07**: Why Choose Fundix Section Check
- **BODY-08**: Apply Beta Section Check