import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import type { IPropertyPaneConfiguration } from '@microsoft/sp-property-pane';

import { HomeApp } from './components/HomeApp';
// Tailwind (kh-*) utilities are injected at runtime by <KhRoot> (doc 03 F-3 — precompiled stylesheet).

/** Bump with package-solution.json — visible in F12 console to confirm deploy. */
const KH_HOME_BUILD = '2.0.8.0';

export interface IKhHomeWebPartProps {}

export default class KhHomeWebPart extends BaseClientSideWebPart<IKhHomeWebPartProps> {
  public render(): void {
    console.info(`[khHome] build ${KH_HOME_BUILD}`);
    this.domElement.classList.add('kh-home-full-bleed');
    const element: React.ReactElement = React.createElement(HomeApp, { context: this.context });
    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    // Content is CMS-driven, not property-pane-driven (planning AP-2 / SP-6).
    return { pages: [] };
  }
}
