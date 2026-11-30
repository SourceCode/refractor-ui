import { useState } from 'react';
import {
  A11yContrastAuditPanel,
  ColorThemePaletteMatrix,
  CustomCodeInjectionDrawer,
  GlobalButtonStyleCustomizer,
  MediaAssetLibraryDrawer,
  PublishScheduleStatusBar,
  SectionBackgroundInspector,
  SectionShapeDividerPicker,
  SeoOgCardPreviewer,
  TypographyPairingPicker,
  UrlRedirectMappingTable,
  type CustomCodeSnippets,
  type GlobalButtonStyleConfig,
  type PublishReleaseStatus,
  type SectionBackgroundConfig,
  type SectionColorThemeId,
  type SectionShapeDividerConfig,
  type SeoOgMetadata,
  type TypographyScaleConfig,
} from '@refractor-ui/core';

export interface SiteStylesPublishingSeoDemosProps {
  componentId: string;
}

export function SiteStylesPublishingSeoDemos({ componentId }: SiteStylesPublishingSeoDemosProps) {
  const [sectionTheme, setSectionTheme] = useState<SectionColorThemeId>('lightest');
  const [typography, setTypography] = useState<TypographyScaleConfig>({
    pairingId: 'swiss',
    baseSizePx: 16,
    lineHeight: 1.5,
    letterSpacingEm: 0,
    scaleRatio: 1.25,
  });
  const [buttonStyle, setButtonStyle] = useState<GlobalButtonStyleConfig>({
    tier: 'primary',
    shape: 'pill',
    borderWeightPx: 1,
    hoverFill: 'solid',
    formFieldStyle: 'glass',
  });
  const [background, setBackground] = useState<SectionBackgroundConfig>({
    mode: 'gradient',
    overlayOpacity: 35,
    parallaxSpeed: 20,
    mediaUrl: '/media/caustic-ribbon.mp4',
  });
  const [divider, setDivider] = useState<SectionShapeDividerConfig>({
    edge: 'bottom',
    shape: 'wave',
    heightPx: 48,
    flipped: false,
    strokeWidth: 2,
  });
  const [codeSnippets, setCodeSnippets] = useState<CustomCodeSnippets>({
    head: '<meta name="theme-color" content="var(--prism-bg-start)" />',
    footer: '<!-- Deferred analytics snippet -->',
    css: '.hero-section { letter-spacing: -0.02em; }',
  });
  const [releaseStatus, setReleaseStatus] = useState<PublishReleaseStatus>('draft');
  const [seoMeta, setSeoMeta] = useState<SeoOgMetadata>({
    title: 'Refractor Optical Glass UI Kit — React 19 Design System',
    description: 'Build luminous, accessible web applications with zero-runtime CSS cascade themes.',
    slug: '/optical-glass-ui',
    domain: 'refractor.design',
  });

  if (componentId === 'color-theme-palette-matrix') {
    return (
      <ColorThemePaletteMatrix
        activeThemeId={sectionTheme}
        onAssignTheme={setSectionTheme}
      />
    );
  }

  if (componentId === 'typography-pairing-picker') {
    return <TypographyPairingPicker value={typography} onChange={setTypography} />;
  }

  if (componentId === 'global-button-style-customizer') {
    return <GlobalButtonStyleCustomizer value={buttonStyle} onChange={setButtonStyle} />;
  }

  if (componentId === 'section-background-inspector') {
    return <SectionBackgroundInspector value={background} onChange={setBackground} />;
  }

  if (componentId === 'section-shape-divider-picker') {
    return <SectionShapeDividerPicker value={divider} onChange={setDivider} />;
  }

  if (componentId === 'custom-code-injection-drawer') {
    return <CustomCodeInjectionDrawer value={codeSnippets} onChange={setCodeSnippets} />;
  }

  if (componentId === 'publish-schedule-status-bar') {
    return (
      <PublishScheduleStatusBar
        status={releaseStatus}
        onSaveDraft={() => setReleaseStatus('draft')}
        onSchedulePublish={() => setReleaseStatus('scheduled')}
        onPushLive={() => setReleaseStatus('live')}
      />
    );
  }

  if (componentId === 'seo-og-card-previewer') {
    return <SeoOgCardPreviewer value={seoMeta} onChange={setSeoMeta} />;
  }

  if (componentId === 'media-asset-library-drawer') {
    return <MediaAssetLibraryDrawer />;
  }

  if (componentId === 'url-redirect-mapping-table') {
    return <UrlRedirectMappingTable />;
  }

  return <A11yContrastAuditPanel />;
}
