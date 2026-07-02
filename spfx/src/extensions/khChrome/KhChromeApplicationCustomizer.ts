import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Log } from '@microsoft/sp-core-library';
import {
  BaseApplicationCustomizer,
  PlaceholderContent,
  PlaceholderName,
} from '@microsoft/sp-application-base';
import { ensureSharePointChromeHidden } from '@shared/styles/hideSharePointChrome';
import { shouldRenderKhChrome } from '@shared/utils/chromeMountGuard';
import { ChromeApp } from './components/ChromeApp';
import { initSp, initGraph } from '@services/integration/spfi';

const LOG_SOURCE = 'KhChromeApplicationCustomizer';
/** Bump with package-solution.json — also logged to F12 console to confirm deploy. */
const KH_CHROME_BUILD = '2.0.8.0';

export interface IKhChromeApplicationCustomizerProperties {}

/**
 * Global chrome (header/nav/footer, FR-CHR-*) rendered into the Top/Bottom
 * page placeholders — one independent React tree per placeholder (Admin Mode
 * is bridged across these and the web-part trees via adminModeBridge, FR-AM-3).
 */
export default class KhChromeApplicationCustomizer extends BaseApplicationCustomizer<IKhChromeApplicationCustomizerProperties> {
  private topPlaceholder: PlaceholderContent | undefined;
  private bottomPlaceholder: PlaceholderContent | undefined;

  public onInit(): Promise<void> {
    ensureSharePointChromeHidden();

    if (!shouldRenderKhChrome()) {
      console.info(`[khChrome] duplicate instance skipped (build ${KH_CHROME_BUILD}).`);
      return Promise.resolve();
    }

    initSp(this.context);
    initGraph(this.context);
    Log.info(LOG_SOURCE, `khChrome initialized (build ${KH_CHROME_BUILD}).`);
    console.info(`[khChrome] build ${KH_CHROME_BUILD}`);
    this.context.placeholderProvider.changedEvent.add(this, this.renderPlaceHolders);
    this.renderPlaceHolders();
    return Promise.resolve();
  }

  private renderPlaceHolders = (): void => {
    if (!this.topPlaceholder) {
      this.topPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Top, {
        onDispose: () => Log.info(LOG_SOURCE, 'Top placeholder disposed.'),
      });
      if (this.topPlaceholder?.domElement) {
        ReactDom.render(
          React.createElement(ChromeApp, { context: this.context, region: 'top' }),
          this.topPlaceholder.domElement
        );
      }
    }

    if (!this.bottomPlaceholder) {
      this.bottomPlaceholder = this.context.placeholderProvider.tryCreateContent(PlaceholderName.Bottom, {
        onDispose: () => Log.info(LOG_SOURCE, 'Bottom placeholder disposed.'),
      });
      if (this.bottomPlaceholder?.domElement) {
        ReactDom.render(
          React.createElement(ChromeApp, { context: this.context, region: 'bottom' }),
          this.bottomPlaceholder.domElement
        );
      }
    }
  };

  protected onDispose(): void {
    if (this.topPlaceholder?.domElement) {
      ReactDom.unmountComponentAtNode(this.topPlaceholder.domElement);
    }
    if (this.bottomPlaceholder?.domElement) {
      ReactDom.unmountComponentAtNode(this.bottomPlaceholder.domElement);
    }
  }
}
