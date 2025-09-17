# NetSuite Automation Framework

This project demonstrates **NetSuite functional automation** using **SuiteScript 2.1, Selenium, and CI/CD pipelines**.

### Features
- SuiteScript 2.1 examples: create Sales Orders, afterSubmit Invoice, search Customers
- Selenium test automation for NetSuite login, order creation, and validation
- API testing examples with Postman collections
- GitHub Actions workflow for automated test execution
- Sample test reports in JUnit format

### Tech Stack
- SuiteScript 2.1 (JavaScript)
- Selenium (Python / JavaScript)
- Node.js / Python
- GitHub Actions CI/CD
- Postman

### Impact
This framework reduces **manual NetSuite regression cycles** from hours to minutes by automating:
- Login and navigation
- Order-to-cash workflows
- Customer searches and reporting

### How to Run
1. Clone repo:
   ```bash
   git clone https://github.com/YOUR_USERNAME/netsuite-automation-framework.git
   ```
2. Install dependencies (Python example):
   ```bash
   pip install -r requirements.txt
   ```
3. Run tests:
   ```bash
   pytest src/automation/
   ```
