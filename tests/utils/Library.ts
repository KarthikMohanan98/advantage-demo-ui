import { Page, Locator } from "@playwright/test";

export class Library {
    private page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async goto(url: string = '/'): Promise<void> {
        await this.page.goto(url);
    }
    async pageWait(timeout: number = 5000) {
        await this.page.waitForTimeout(timeout);
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return await this.page.url();
    }

    async pageWaitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle' = 'networkidle', timeout: number = 30000) {
        await this.page.waitForLoadState(state, { timeout });
    }

    async waitForLocatorToBeVisible(locator: Locator, options?: { timeout?: number }): Promise<void> {
        const timeout = options?.timeout || 30000;
        await locator.waitFor({ state: 'visible', timeout });
    }

}