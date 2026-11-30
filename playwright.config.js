// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Cấu hình Playwright cho bài seminar Automation Testing.
 * - baseURL: trang web dùng để demo (saucedemo.com)
 * - screenshot: 'on'  -> chụp màn hình MỌI test (dùng làm evidence khi thuyết trình)
 * - video / trace     -> chỉ giữ khi test fail (tiết kiệm dung lượng)
 * - reporter 'html'   -> sinh HTML report đẹp, mở bằng: npm run report
 */
module.exports = defineConfig({
  testDir: './tests',
  // Chạy các file test song song cho nhanh
  fullyParallel: true,
  // Trên CI: cấm .only bị quên, cho retry 1 lần, giới hạn 2 worker
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,
    actionTimeout: 10_000,
    screenshot: 'on',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
