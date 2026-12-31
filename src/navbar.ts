import { Navbar } from '@docusaurus/theme-common';
import { packages } from './package.config';
import { DeepPartial } from './types';

const navbar: DeepPartial<Navbar> = {
  title: 'CatBee',
  logo: {
    alt: 'Catbee Logo',
    src: 'https://assets.catbee.in/favicons/light/favicon-192x192.png',
    srcDark: 'https://assets.catbee.in/favicons/dark/favicon-192x192.png'
  },
  items: [
    {
      type: 'docSidebar',
      sidebarId: 'docsSidebar',
      position: 'left',
      label: 'Documentation',
      className: 'navbar-docs-link'
    },
    {
      type: 'dropdown',
      label: 'Packages',
      position: 'left',
      className: 'navbar-packages-dropdown',
      items: [
        ...packages
          .filter(pkg => pkg.startsWith('@catbee'))
          .map(pkg => ({
            label: pkg,
            to: `/docs/${pkg}/intro`
          })),
        {
          type: 'html',
          value: '<hr style="margin: 0.3rem 0;">'
        },
        ...packages
          .filter(pkg => pkg.startsWith('@ng-catbee'))
          .map(pkg => ({
            label: pkg,
            to: `/docs/${pkg}/intro`
          }))
      ]
    },
    {
      type: 'dropdown',
      label: 'Tools',
      position: 'left',
      className: 'navbar-tools-dropdown',
      items: [
        { href: 'https://ide.catbee.in', label: 'JS/TS Online Compiler' },
        { href: 'https://diff.catbee.in', label: 'Diff Checker' }
      ]
    },
    {
      type: 'dropdown',
      label: 'Products',
      position: 'left',
      className: 'navbar-products-dropdown',
      items: [
        {
          to: '/catbee-container-studio/',
          label: 'CatBee Container Studio',
          className: 'navbar-item-new-badge',
          activeBaseRegex: '^/catbee-container-studio/?$'
        },
        {
          to: '/catbee-container-studio/docs/',
          label: 'Container Studio Docs',
          activeBaseRegex: '^/catbee-container-studio/docs(?:/|$)'
        },
        {
          href: 'https://apps.microsoft.com/detail/9NX6H3J2RNX2?referrer=appbadge&mode=full',
          label: 'Get it from Microsoft Store'
        }
      ]
    },
    { to: '/license', label: 'License', position: 'left', className: 'navbar-license-link' },
    {
      type: 'search',
      position: 'right'
    },
    {
      label: 'GitHub',
      position: 'right',
      className: 'navbar-github-dropdown',
      items: [
        { href: 'https://github.com/catbee-technologies/catbee-utils', label: 'Catbee Utils' },
        { href: 'https://github.com/catbee-technologies/catbee-mysql', label: 'Catbee MySQL' },
        {
          type: 'html',
          value: '<hr style="margin: 0.3rem 0;">'
        },
        { href: 'https://github.com/catbee-technologies/ng-catbee', label: 'Ng Catbee' },
        {
          type: 'html',
          value: '<hr style="margin: 0.3rem 0;">'
        },
        { href: 'https://github.com/catbee-technologies/catbee-container-studio', label: 'Container Studio' }
      ]
    },
    {
      label: 'NPM',
      position: 'right',
      className: 'navbar-npm-dropdown',
      items: [
        ...packages
          .filter(pkg => pkg.startsWith('@catbee'))
          .map(pkg => ({ href: `https://www.npmjs.com/package/${pkg}`, label: pkg })),
        {
          type: 'html',
          value: '<hr style="margin: 0.3rem 0;">'
        },
        ...packages
          .filter(pkg => pkg.startsWith('@ng-catbee'))
          .map(pkg => ({ href: `https://www.npmjs.com/package/${pkg}`, label: pkg }))
      ]
    }
  ],
  hideOnScroll: false
};

export default navbar;
