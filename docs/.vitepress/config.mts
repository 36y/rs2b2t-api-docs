import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'rs2b2t developer hub',
  description: 'Revision 289 external scripting API, game database, mechanics, examples and AI resources for rs2b2t.',
  base: '/rs2b2t-api-docs/',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['meta', { name: 'theme-color', content: '#111827' }],
    ['meta', { name: 'description', content: 'Source-grounded revision 289 external scripting documentation for rs2b2t.' }],
    ['link', { rel: 'icon', href: 'https://rs2b2t.com/img/rs2b2t-shield-goldlit.png?v=1', type: 'image/png' }]
  ],
  markdown: {
    lineNumbers: true
  },
  themeConfig: {
    siteTitle: 'rs2b2t',
    nav: [
      { text: 'Getting Started', link: '/guide/' },
      { text: 'API', link: '/api/reference/' },
      { text: 'Game DB', link: '/game/' },
      { text: 'Mechanics', link: '/mechanics/' },
      { text: 'Cookbook', link: '/cookbook/' },
      { text: 'AI', link: '/ai/' },
      { text: 'Troubleshooting', link: '/troubleshooting/' },
      { text: 'Developer', link: '/contributing/' }
    ],
    search: {
      provider: 'local',
      options: {
        detailedView: true
      }
    },
    sidebar: [
      {
        text: 'Start Here',
        items: [
          { text: 'Beginner learning path', link: '/guide/' },
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Script Development Setup', link: '/guide/development-setup' },
          { text: 'TypeScript Primer', link: '/guide/typescript-primer' },
          { text: 'Bot Lifecycle', link: '/guide/bot-lifecycle' },
          { text: 'Scripting Basics', link: '/guide/scripting-basics' },
          { text: 'Events, Settings & Paint', link: '/guide/events-settings-paint' },
          { text: 'Reliable Scripts', link: '/guide/reliability' },
          { text: 'Writing Reliable Scripts (manual)', link: '/guide/patterns' }
        ]
      },
      {
        text: 'API Reference',
        items: [
          { text: 'Overview', link: '/api/' },
          { text: 'Generated reference (all exports)', link: '/api/reference/' },
          { text: 'Bots', link: '/api/bots' },
          { text: 'Execution', link: '/api/execution' },
          { text: 'Game', link: '/api/game' },
          { text: 'Entities & Queries', link: '/api/entities' },
          { text: 'Inventory', link: '/api/inventory' },
          { text: 'Equipment', link: '/api/equipment' },
          { text: 'Weapon Specials', link: '/api/combat-special' },
          { text: 'Skills', link: '/api/skills' },
          { text: 'Banking', link: '/api/banking' },
          { text: 'Shops', link: '/api/shops' },
          { text: 'Trade', link: '/api/trade' },
          { text: 'Dialogue', link: '/api/dialogue' },
          { text: 'Quests', link: '/api/quests' },
          { text: 'Navigation', link: '/api/navigation' },
          { text: 'Reachability', link: '/api/reachability' },
          { text: 'Events', link: '/api/events' },
          { text: 'Settings', link: '/api/settings' },
          { text: 'Canvas & Overlays', link: '/api/canvas' },
          { text: 'Acquisition & Tools', link: '/api/acquisition' },
          { text: 'World Catalogs', link: '/api/catalogs' },
          { text: 'Low-Level Reader', link: '/api/reader' }
        ]
      },
      {
        text: 'API Audit',
        items: [
          { text: 'Coverage & Drift', link: '/api/coverage' },
          { text: 'Generated Member Audit', link: '/api/generated-audit' },
          { text: 'ABI Boundary', link: '/concepts/abi' },
          { text: 'Client-ABI-Only APIs', link: '/api/client-only' }
        ]
      },
      {
        text: 'Game Database',
        items: [
          { text: 'Overview', link: '/game/' },
          { text: 'Items', link: '/game/items' },
          { text: 'NPCs', link: '/game/npcs' },
          { text: 'World Objects', link: '/game/locs' },
          { text: 'Shops', link: '/game/shops' },
          { text: 'Quests', link: '/game/quests' },
          { text: 'Resources', link: '/game/resources' },
          { text: 'Transport', link: '/game/transport' },
          { text: 'Spawns & Ground Items', link: '/game/spawns' },
          { text: 'Interfaces', link: '/game/interfaces' },
          { text: 'Dataset Schema', link: '/game/schema' }
        ]
      },
      {
        text: 'Game Mechanics',
        items: [
          { text: 'Overview', link: '/mechanics/' },
          { text: 'Ticks & Actions', link: '/mechanics/ticks-and-actions' },
          { text: 'Movement & Reachability', link: '/mechanics/movement' },
          { text: 'Inventory & Banking', link: '/mechanics/inventory-banking' },
          { text: 'Skills & Production', link: '/mechanics/skills-production' },
          { text: 'Combat, Prayer & Dialogue', link: '/mechanics/combat-prayer-dialogue' },
          { text: 'Shops, Quests & Transport', link: '/mechanics/shops-quests-transport' },
          { text: 'Observable Completion', link: '/mechanics/completion' }
        ]
      },
      {
        text: 'Script Cookbook',
        items: [
          { text: 'Overview', link: '/cookbook/' },
          { text: 'Beginner Examples', link: '/cookbook/beginner' },
          { text: 'Intermediate Examples', link: '/cookbook/intermediate' },
          { text: 'Advanced Examples', link: '/cookbook/advanced' }
        ]
      },
      {
        text: 'AI Scripting',
        items: [
          { text: 'AI Resources', link: '/ai/' },
          { text: 'Starter Prompt', link: '/ai/starter-prompt' }
        ]
      },
      {
        text: 'Troubleshooting',
        items: [{ text: 'Troubleshooting Guide', link: '/troubleshooting/' }]
      },
      {
        text: 'Developer Resources',
        items: [
          { text: 'Developer Resources', link: '/contributing/' },
          { text: 'Source of Truth', link: '/contributing/source-of-truth' },
          { text: 'Provenance & Accuracy', link: '/contributing/provenance' },
          { text: 'Licensing & Attribution', link: '/contributing/licensing' },
          { text: 'Reproduction', link: '/contributing/reproduction' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/36y/rs2b2t-api-docs' }
    ],
    footer: {
      message: 'Independent, source-grounded documentation. Upstream Lost City data is not proof of live rs2b2t behaviour.',
      copyright: 'Revision 289 -- verified against pinned public sources'
    },
    outline: {
      level: [2, 3],
      label: 'On this page'
    },
    docFooter: {
      prev: 'Previous page',
      next: 'Next page'
    },
    lastUpdated: {
      text: 'Last updated'
    }
  }
});


