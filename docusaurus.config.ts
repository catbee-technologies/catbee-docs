// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)
import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import headTags from './src/headtags';
import navbar from './src/navbar';
import footer from './src/footer';

const config: Config = {
  title: 'CatBee',
  tagline: 'Production-Grade Utilities for Angular & TypeScript',
  favicon: 'https://assets.catbee.in/favicons/transparent/favicon.ico',
  future: { v4: true },
  url: 'https://catbee.in',
  baseUrl: '/',
  headTags,
  organizationName: 'catbee-technologies',
  projectName: '@catbee/utils',
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn'
    }
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/docs',
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          breadcrumbs: true,
          showLastUpdateAuthor: true,
          editUrl: 'https://github.com/catbee-technologies/catbee-docs/tree/main/'
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn'
        },
        pages: {
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            '**/config.ts'
          ]
        },
        theme: {
          customCss: ['./src/css/styles.scss']
        }
      } satisfies Preset.Options
    ]
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true
    },
    // announcementBar: {
    //   id: 'new-release-monaco-editor-v21',
    //   content: `🚀 Monaco Editor v21 is now available on <a href="https://www.npmjs.com/package/@ng-catbee/monaco-editor">npm</a>!`,
    //   backgroundColor: 'var(--catbee-primary-color)',
    //   textColor: '#ffffff',
    //   isCloseable: true
    // },
    navbar,
    footer,
    algolia: {
      appId: 'SULA4ODR5K',
      apiKey: 'c1ca6b1bdecb0c04ec41317e3e0983dc',
      indexName: 'catbee_docs'
      // askAi: 'iUNsiSy95pWK'
    },
    prism: {
      theme: prismThemes.vsLight,
      darkTheme: prismThemes.dracula,
      magicComments: [
        {
          className: 'code-block-diff-old',
          line: 'code-block-diff-old',
          block: { start: 'code-block-diff-old-start', end: 'code-block-diff-old-end' }
        },
        {
          className: 'code-block-diff-new',
          line: 'code-block-diff-new',
          block: { start: 'code-block-diff-new-start', end: 'code-block-diff-new-end' }
        }
      ]
    }
  } satisfies Preset.ThemeConfig,
  plugins: [
    '@docusaurus/plugin-client-redirects',
    'docusaurus-plugin-sass',
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'container-studio',
        path: 'container-studio-docs',
        routeBasePath: '/catbee-container-studio/docs',
        sidebarPath: './sidebarsContainerStudio.ts',
        showLastUpdateTime: true,
        breadcrumbs: true,
        showLastUpdateAuthor: true,
        editUrl: 'https://github.com/catbee-technologies/catbee-docs/tree/main/'
      }
    ]
  ],
  clientModules: ['./src/vercel-insights.ts']
};

export default config;
