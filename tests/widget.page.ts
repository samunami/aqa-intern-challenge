import { Page, Locator } from "@playwright/test";

const WidgetPageSelectors = {
    WRAPPER: '.sc-dino-typography-h [class^="widget__"]',
    WIDGET_BODY: '[class^="widgetWrapper"] [class^="widget__"]',
    HEADER_TEXT: 'header h5',
    BUTTON_OPEN: '[data-test="openWidget"]',
    BUTTON_WRITE_TO_US: '[data-test="button_feedback_form"]',
    ARTICLE_POPULAR_TITLE: '[class^="popularTitle__"]',
    ARTICLE_POPULAR_LIST:
        '[class^="popularTitle__"] + ul[class^="articles__"]',
    ARTICLE_POPULAR_LIST_ITEM:
        '[class^="popularTitle__"] + ul[class^="articles__"] > li',
};

export class WidgetPage {
    static selector = WidgetPageSelectors;
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    wrapper(): Locator {
        return this.page.locator(WidgetPage.selector.WRAPPER);
    }

    async openWidget(): Promise<void> {
        await this.wrapper()
            .locator(WidgetPage.selector.BUTTON_OPEN)
            .click();
    }

    getWidgetBody(): Locator {
        return this.page.locator(WidgetPage.selector.WIDGET_BODY);
    }

    getPopularArticles(): Locator {
        return this.wrapper().locator(
            WidgetPage.selector.ARTICLE_POPULAR_LIST_ITEM
        );
    }

    async clickWriteToUs(): Promise<void> {
        await this.wrapper()
            .locator(WidgetPage.selector.BUTTON_WRITE_TO_US)
            .click();
    }

    async getTitle(): Promise<string | null> {
        return await this.wrapper()
            .locator(WidgetPage.selector.HEADER_TEXT)
            .textContent();
    }
}