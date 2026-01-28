/** @type {import('nextra-theme-docs').DocsThemeConfig} */
const config = {
    logo: 'はなえみダイレクト - 本番システム仕様書',
    project: {
        link: 'https://github.com/soct/hanaemi-direct',
    },
    docsRepositoryBase: 'https://github.com/soct/hanaemi-direct/tree/main/docs',
    footer: {
        text: '© 2026 SOCT Inc.',
    },
    sidebar: {
        defaultMenuCollapseLevel: 1,
        toggleButton: true,
    },
    toc: {
        float: true,
    },
    navigation: {
        prev: true,
        next: true,
    },
    primaryHue: 200,
    useNextSeoProps() {
        return {
            titleTemplate: '%s – はなえみダイレクト Spec',
        }
    },
}

module.exports = config
