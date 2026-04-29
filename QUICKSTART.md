# 🚀 QUICK START GUIDE

## Instant Setup (60 seconds)

### Step 1: Open the Website Locally
```bash
# Navigate to the folder
cd firstwebsite

# Option A: Direct open
open index.html

# Option B: Local server (recommended)
python -m http.server 8000
# Visit: http://localhost:8000
```

### Step 2: Test Responsiveness
1. Open in browser
2. Press `F12` (Developer Tools)
3. Press `Ctrl+Shift+M` (Responsive Mode)
4. Test different screen sizes

### Step 3: Deploy (Choose One)

#### 🟢 GITHUB PAGES (FREE)
```bash
git init
git add .
git commit -m "Kernel Institute website"
git remote add origin https://github.com/YOUR_USERNAME/kernel-institute.git
git branch -M main
git push -u origin main
```
Then in GitHub:
- Settings → Pages → Deploy from main branch
- Your site: `https://YOUR_USERNAME.github.io/kernel-institute`

#### 🟢 NETLIFY (FREE)
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop the `firstwebsite` folder
3. Done! Your site is live immediately

#### 🟢 VERCEL (FREE)
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import from Git or upload files
4. Deploy

---

## 📝 Customization Checklist

- [ ] Update contact email in Contact page
- [ ] Replace `logo.png` with your logo
- [ ] Update team members (Team page)
- [ ] Update publications (Publications page)
- [ ] Customize colors in `style.css` if needed
- [ ] Add your mission/vision text
- [ ] Update social media links in footer
- [ ] Test on mobile, tablet, desktop
- [ ] Deploy to live server

---

## 🎨 Key Files to Edit

| File | What to Change |
|------|----------------|
| `index.html` | All content, text, team, publications |
| `style.css` | Colors, fonts, spacing (for customization) |
| `script.js` | Don't touch unless you know JS |
| `logo.png` | Replace with your brand logo |

---

## 🌐 Pages in the Site

- 🏠 **Home** — Introduction & hero
- 📖 **About** — Your story
- 🔬 **Research** — Research programs
- 🎓 **Academy** — Education initiatives
- 🚀 **Accelerator** — Startup program
- 🤖 **AI for Dev** — AI initiatives
- 👥 **Team** — Your leadership
- 📚 **Publications** — Research papers
- 💬 **Contact** — Contact form

---

## 🔗 Useful Links

| Purpose | Link |
|---------|------|
| Deploy to GitHub | [github.com/new](https://github.com/new) |
| Deploy to Netlify | [netlify.com](https://netlify.com) |
| Deploy to Vercel | [vercel.com](https://vercel.com) |
| Free Images | [unsplash.com](https://unsplash.com) |
| Custom Domain | [namecheap.com](https://namecheap.com) |

---

## ⚡ Performance Test

### Check Your Site Speed
1. Google PageSpeed Insights: [pagespeed.web.dev](https://pagespeed.web.dev)
2. GTmetrix: [gtmetrix.com](https://gtmetrix.com)
3. WebPageTest: [webpagetest.org](https://webpagetest.org)

---

## 📞 Need Help?

### Common Issues

**Q: Pages not loading?**
- A: Refresh browser (Ctrl+R or Cmd+R)
- Make sure you're using a local server, not file:// URL

**Q: Mobile menu stuck?**
- A: Press Escape or click outside menu
- Clear browser cache (Ctrl+Shift+Delete)

**Q: Deployment not working?**
- A: Make sure to include the config file (netlify.toml, vercel.json, or .htaccess)
- GitHub Pages needs 30 seconds to deploy

**Q: Want to add more pages?**
- A: Add new `<div id="page-NAME" class="page">` in HTML
- Add nav link: `<li><a onclick="showPage('NAME')">Name</a></li>`
- Update script.js validPages array

---

## 🎯 Next Steps After Launch

1. **Monitor Analytics** — Add Google Analytics
2. **Collect Feedback** — Add contact form tracking
3. **Update Content** — Add blog/news section
4. **Optimize SEO** — Add meta tags, structured data
5. **Improve Performance** — Optimize images, enable caching

---

**Ready to go live? Pick your platform and deploy!** 🚀

For full documentation, see [README.md](README.md)
