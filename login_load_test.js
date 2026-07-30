import { browser } from 'k6/browser';
import { check, sleep } from 'k6';

export const options = {
    scenarios: {
        login_flow: {
            executor: 'constant-arrival-rate',
            rate: 2,
            timeUnit: '1s',
            duration: '5s',          // total test duration, adjust as needed
            preAllocatedVUs: 10,
            maxVUs: 20,
            exec: 'login',
            options: {
                browser: {
                    type: 'chromium',
                },
            },
        },
    },
    thresholds: {
        checks: ['rate>0.95'],       // fail test if <95% of checks pass
    },
};

export async function login() {
    const page = await browser.newPage();

    try {
        const res = await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'networkidle' });

        check(res, { 'page loaded (status 200)': (r) => r.status() === 200 });

        await page.locator('#username').type('tomsmith');
        await page.locator('#password').type('SuperSecretPassword!');

        await page.waitForNavigation();
        await page.locator('button[type="submit"]').click();

        const flashMessage = await page.locator('#flash');
        check(flashMessage, { 'login succeeded': (el) => el.textContent().includes('You logged into a secure area') });

    } catch (err) {
        console.error(`Iteration failed: ${err}`);
    } finally {
        await page.close();
        sleep(1);
    }
}