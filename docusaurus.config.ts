import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Embedded Design Laboratory',
  tagline: 'Projekt studencki',
  favicon: 'img/favicon.ico',
  url: 'https://embedded-design-laboratory.github.io',
  baseUrl: '/',
  organizationName: 'Embedded-Design-Laboratory',
  projectName: 'embedded-design-laboratory.github.io',
  // deploymentBranch: 'gh-pages',
  trailingSlash: false,

  future: {
    v4: true,
  },

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'pl',
    locales: ['pl'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
              'https://github.com/Embedded-Design-Laboratory/embedded-design-laboratory.github.io/tree/main/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'EDL',
      logo: {
        alt: 'Embedded Design Laboratory Logo',
        src: 'img/edl.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'documentationSidebar',
          position: 'left',
          label: 'Dokumentacja',
        },
        {
          href: 'https://github.com/Embedded-Design-Laboratory',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Sekcje',
          items: [
            {
              label: 'Dokumentacja',
              to: '/docs/intro',
            },
            {
              label: 'Dokumentacja 1',
              to: '/docs/category/tutorial---basics',
            },
            {
              label: 'Dokumentacja 2',
              to: '/docs/category/tutorial---extras',
            },
          ],
        },
        {
          title: 'Społeczność',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/Embedded-Design-Laboratory',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Embedded Design Laboratory`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'c', 'cpp', 'json', 'python'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
