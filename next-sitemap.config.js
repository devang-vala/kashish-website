/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://kashish-svnit.vercel.app', 
  generateRobotsTxt: true,           
  sitemapSize: 7000,
  exclude: ['/404', "/favicon.ico"],
  transform: async (config, path) => {
    return {
      loc: path,
      changefreq: "daily",
      priority: path === "/" ? 1.0 : 0.7, // homepage = 1.0, others = 0.7
      lastmod: new Date().toISOString(),
    };
},
};
