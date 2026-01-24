# Mobile PWA Testing with Playwright & LambdaTest

A React + TypeScript Progressive Web App (PWA) with end-to-end testing using Playwright, configured to run on both local browsers and LambdaTest's cloud-based mobile devices.

## 🎯 Project Overview

This project demonstrates:
- **Mobile-first React PWA** with a login form
- **Playwright E2E testing** across multiple browsers and devices
- **LambdaTest integration** for cloud-based mobile device testing
- **Automated test execution** with device emulation and real cloud devices

## ✨ Features

- ✅ React + TypeScript + Vite
- ✅ Mobile-responsive login page
- ✅ Playwright test automation
- ✅ Local browser testing (Chrome, Firefox, Safari, Edge)
- ✅ Mobile device emulation (Pixel 5, iPhone 12)
- ✅ LambdaTest cloud device testing
- ✅ Automatic dev server startup for tests
- ✅ HTML test reports

## 📋 Prerequisites

- **Node.js** 18+ and npm
- **LambdaTest account** (free tier available at [lambdatest.com](https://www.lambdatest.com))
- **LambdaTest credentials** (Username and Access Key from Account Settings)

## 🚀 Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd mobile-pwa-testing
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

4. **Set up environment variables:**
   
   Create a `.env` file in the project root:
   ```bash
   touch .env
   ```
   
   Add your LambdaTest credentials:
   ```env
   LT_USERNAME=your-username@example.com
   LT_ACCESS_KEY=your-access-key-here
   ```
   
   > ⚠️ **Important:** The `.env` file is already in `.gitignore` to prevent committing credentials.

5. **Download LambdaTest Tunnel (for cloud testing):**
   
   - Visit [LambdaTest Tunnel Documentation](https://www.lambdatest.com/support/docs/lambdatest-tunnel/)
   - Download the tunnel binary for your OS (macOS/Linux/Windows)
   - Extract and make it executable:
     ```bash
     # macOS/Linux
     chmod +x LT
     ```

## 🧪 Running Tests

### Local Testing (No LambdaTest Required)

Run tests on local browsers with device emulation:

```bash
# Run all tests on all configured browsers/devices
npx playwright test

# Run tests on a specific browser
npx playwright test --project=chromium
npx playwright test --project="Mobile Chrome"

# Run tests with browser visible (useful for debugging)
npx playwright test --headed

# Run tests with UI mode (interactive)
npx playwright test --ui

# Run a specific test file
npx playwright test tests/login.spec.ts
```

### LambdaTest Cloud Testing

To run tests on LambdaTest's cloud devices:

1. **Start the LambdaTest tunnel** (in a separate terminal):
   ```bash
   ./LT --user YOUR_USERNAME --key YOUR_ACCESS_KEY
   ```
   
   You should see:
   ```
   INFO    Tunnel binary started on port :9090
   INFO    You can start testing now
   ```
   
   > ⚠️ **Keep this terminal open** while running tests!

2. **Run tests on LambdaTest:**
   ```bash
   npx playwright test --project="LambdaTest Pixel 5"
   ```

3. **View test results:**
   - Test results appear in the terminal
   - HTML report: `npx playwright show-report`
   - LambdaTest dashboard: Check your [LambdaTest dashboard](https://automation.lambdatest.com/) for video recordings and logs

## 🏗️ Project Structure

```
mobile-pwa-testing/
├── src/
│   ├── pages/
│   │   ├── LoginPage.tsx      # Login form component
│   │   └── LoginPage.css       # Login page styles
│   ├── App.tsx                 # Main app component
│   └── main.tsx                # App entry point
├── tests/
│   └── login.spec.ts           # Playwright test file
├── playwright.config.ts        # Playwright configuration
├── .env                        # Environment variables (not in git)
├── package.json
└── README.md
```

## ⚙️ Configuration

### Playwright Configuration

The `playwright.config.ts` file includes:

- **Local browser projects:** Chromium, Firefox, WebKit, Edge, Chrome
- **Mobile emulation:** Pixel 5, iPhone 12
- **LambdaTest project:** Cloud device testing with tunnel support
- **Automatic dev server:** Starts `npm run dev` before tests
- **Base URL:** `http://localhost:5173`

### LambdaTest Configuration

The LambdaTest project is configured with:
- **Browser:** Chrome (latest)
- **Platform:** Windows 10 (with mobile viewport emulation)
- **Tunnel:** Enabled for localhost access
- **Features:** Network logs, video recording, console logs

## 🧩 Writing Tests

Tests use `data-testid` attributes for reliable element selection:

```typescript
// Example test
test('should fill in login form', async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("email").fill("user@example.com");
  await page.getByTestId("password").fill("password123");
  await page.getByTestId("submit").click();
  await expect(page.getByTestId("welcome-message")).toBeVisible();
});
```

### Best Practices

- ✅ Use `data-testid` for element selection (not CSS classes)
- ✅ Use `expect()` for assertions
- ✅ Use `await` for all async operations
- ✅ Use relative paths with `baseURL` configured

## 🐛 Troubleshooting

### LambdaTest Connection Issues

**Error: `401 Unauthorized`**
- Check your `.env` file has correct `LT_USERNAME` and `LT_ACCESS_KEY`
- Verify credentials in LambdaTest dashboard

**Error: `ERR_CONNECTION_REFUSED`**
- Make sure the LambdaTest tunnel is running
- Don't close the terminal where the tunnel is running
- Verify tunnel shows "You can start testing now"

**Error: `Chrome version 13.0 is not supported`**
- Use `browserVersion: 'latest'` in capabilities
- Playwright requires Chrome 83+ on LambdaTest

### Local Testing Issues

**Tests can't find elements:**
- Verify `data-testid` attributes match in component and test
- Check spelling: `data-testid` (not `data-test-id`)

**Dev server not starting:**
- Check `npm run dev` works manually
- Verify port 5173 is not in use

## 📚 Key Concepts Learned

1. **Test IDs:** Using `data-testid` for stable element selection
2. **Playwright API:** `fill()`, `click()`, `expect()`, `getByTestId()`
3. **Device Emulation:** Difference between emulation and real devices
4. **LambdaTest Integration:** Cloud device testing via WebSocket
5. **Tunnels:** Exposing localhost to cloud devices
6. **Environment Variables:** Secure credential management with dotenv

## 🔗 Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production

# Testing
npx playwright test                    # Run all tests
npx playwright test --ui                # Interactive UI mode
npx playwright test --headed           # Show browser
npx playwright show-report             # View HTML report

# LambdaTest
./LT --user USERNAME --key ACCESS_KEY  # Start tunnel
```

## 📖 Resources

- [Playwright Documentation](https://playwright.dev/)
- [LambdaTest Documentation](https://www.lambdatest.com/support/docs/)
- [LambdaTest Tunnel Guide](https://www.lambdatest.com/support/docs/lambdatest-tunnel/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

## 📝 License

MIT

---

**Happy Testing Devs and Tester! 🚀**
