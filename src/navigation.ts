import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: '首页', href: getPermalink('/') },
    { text: '关于我们', href: getPermalink('/about') },
    { text: '文章与动态', href: getBlogPermalink() },
    { text: 'GitHub', href: 'https://github.com/io-club/io-club.github.io' },
  ],
  actions: [
    { text: '加入 IO 社', href: getPermalink('/#join'), icon: 'tabler:arrow-up-right', variant: 'primary' as const },
  ],
};

export const footerData = {
  links: [
    {
      title: '认识 IO Club',
      links: [
        { text: '关于我们', href: getPermalink('/about') },
        { text: '技术方向', href: getPermalink('/#explore') },
        { text: '加入 IO 社', href: getPermalink('/#join') },
        { text: '文章与动态', href: getBlogPermalink() },
      ],
    },
    {
      title: '保持连接',
      links: [
        { text: 'GitHub 仓库', href: 'https://github.com/io-club/io-club.github.io' },
        { text: 'RSS 订阅', href: getAsset('/rss.xml') },
      ],
    },
  ],
  secondaryLinks: [],
  footNote: `© ${new Date().getFullYear()} IO Club · <a class="underline" href="https://github.com/io-club/io-club.github.io">GitHub 仓库</a>`,
};
