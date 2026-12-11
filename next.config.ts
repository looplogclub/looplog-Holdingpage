import type { NextConfig } from "next";

// The app itself lives on app.looplog.club. This site is only the homepage, so
// app addresses typed or shared with looplog.club are sent there instead of a 404.
const APP = "https://app.looplog.club";
const APP_PAGES = [
  "admin", "badges", "bucket-list", "coasters", "copyright", "dashboard", "days",
  "feed", "forgot-password", "import", "install", "leaderboard", "lists", "login",
  "my-coasters", "offline", "parks", "photo-credits", "privacy", "profile",
  "reset-password", "rides", "settings", "signup", "terms", "today", "u", "welcome",
];

const nextConfig: NextConfig = {
  async redirects() {
    // Not permanent, so browsers don't remember them if the sites change.
    // Query strings (such as invite links) are passed on as they are.
    return APP_PAGES.map((page) => ({
      source: `/${page}/:path*`,
      destination: `${APP}/${page}/:path*`,
      permanent: false,
    }));
  },
};

export default nextConfig;
