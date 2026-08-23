/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.truetalk.co.in', // change to your actual domain
    generateRobotsTxt: true, // ✅ this will generate robots.txt
    generateIndexSitemap: true,
    sitemapSize: 5000,
    changefreq: 'weekly',
    priority: 0.7,
};
