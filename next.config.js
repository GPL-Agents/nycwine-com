/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Old NYCWine ASP.NET URLs still get traffic from bookmarks, backlinks and
  // bots. Send each one to the current page instead of a 404.
  async redirects() {
    return [
      { source: '/Reviews.aspx', destination: '/news', statusCode: 301 },
      { source: '/FineWines/Reviews.aspx', destination: '/news', statusCode: 301 },
      { source: '/WineClasses', destination: '/events', statusCode: 301 },
      { source: '/Wineries/FeaturedStoresAndWinery', destination: '/wineries', statusCode: 301 },
      { source: '/Stores/IsWine/FeaturedWines', destination: '/stores', statusCode: 301 },
      { source: '/StoreAccount/EditWineList.aspx', destination: '/stores', statusCode: 301 },
      { source: '/Aboutus', destination: '/about', statusCode: 301 },
      { source: '/SiteMap.aspx', destination: '/sitemap.xml', statusCode: 301 },
      { source: '/contact', destination: '/#contact', statusCode: 301 },
      { source: '/press', destination: '/news', statusCode: 301 },
      { source: '/home', destination: '/', statusCode: 301 },
    ];
  },
};

module.exports = nextConfig; 
