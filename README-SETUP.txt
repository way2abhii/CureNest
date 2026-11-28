CURE NEST GLOBAL - SETUP
1. Edit your products: open /admin on your live site (https://curenestglobal.in/admin/) after setup below.
2. Company details/licences: Admin > Website content > "Company details and licences".

ADMIN SETUP (one time, free):
 a) Create a free GitHub account and a PRIVATE repository named "curenestglobal". Upload all files in this folder.
 b) In admin/config.yml change repo: YOUR-GITHUB-USERNAME/curenestglobal to your real username.
 c) Connect the repo to Cloudflare Pages (or Netlify): build command empty, output folder "/". Then add the domain curenestglobal.in.
 d) In GitHub > Settings > Developer settings > Fine-grained tokens, create a token for that one repo with "Contents: Read and write".
 e) Open /admin, choose "Sign in with token", paste the token. Keep the token private.
 Each save in admin commits to GitHub and the site republishes in about a minute.
 The admin panel only works on a Git-connected host (Cloudflare Pages/Netlify), not on plain GoDaddy FTP hosting.
