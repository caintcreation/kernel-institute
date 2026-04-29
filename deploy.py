#!/usr/bin/env python3
"""
KERNEL INSTITUTE WEBSITE — DEPLOYMENT HELPER SCRIPT

This script helps you test and deploy the website.
Run: python3 deploy.py
"""

import os
import sys
import subprocess
from pathlib import Path

# ANSI Colors for terminal output
class Colors:
    HEADER = '\033[95m'
    OKBLUE = '\033[94m'
    OKGREEN = '\033[92m'
    WARNING = '\033[93m'
    FAIL = '\033[91m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'
    UNDERLINE = '\033[4m'

def print_banner():
    """Print welcome banner"""
    print(f"""
{Colors.HEADER}{Colors.BOLD}
╔══════════════════════════════════════════════════════════╗
║     KERNEL INSTITUTE — WEBSITE DEPLOYMENT HELPER        ║
║                                                          ║
║  🚀 Ready to go live? This script helps you deploy.     ║
╚══════════════════════════════════════════════════════════╝
{Colors.ENDC}
    """)

def check_files():
    """Check if all required files exist"""
    print(f"{Colors.BOLD}📋 Checking required files...{Colors.ENDC}")
    
    required_files = [
        'index.html',
        'style.css',
        'script.js',
        'logo.png',
        'README.md'
    ]
    
    missing = []
    for file in required_files:
        if os.path.exists(file):
            print(f"  ✅ {file}")
        else:
            print(f"  ❌ {file} (MISSING)")
            missing.append(file)
    
    if missing:
        print(f"\n{Colors.WARNING}⚠️  Missing files: {', '.join(missing)}{Colors.ENDC}")
        return False
    else:
        print(f"\n{Colors.OKGREEN}✅ All required files present!{Colors.ENDC}\n")
        return True

def run_local_server():
    """Run local development server"""
    print(f"{Colors.OKBLUE}{Colors.BOLD}🌐 Starting local server...{Colors.ENDC}")
    print(f"   Visit: {Colors.BOLD}http://localhost:8000{Colors.ENDC}")
    print(f"   Press Ctrl+C to stop\n")
    
    try:
        subprocess.run(['python', '-m', 'http.server', '8000'])
    except KeyboardInterrupt:
        print(f"\n{Colors.WARNING}Server stopped.{Colors.ENDC}")
    except FileNotFoundError:
        print(f"{Colors.FAIL}Python not found. Install Python 3.{Colors.ENDC}")

def deployment_options():
    """Show deployment options"""
    print(f"{Colors.BOLD}🚀 Deployment Options:{Colors.ENDC}\n")
    
    options = [
        ("1", "GitHub Pages", "Free hosting, easy setup"),
        ("2", "Netlify", "Free tier with great features"),
        ("3", "Vercel", "Optimized for SPA"),
        ("4", "Traditional Hosting", "FTP/cPanel"),
        ("5", "View Documentation", "Read deployment guide"),
        ("0", "Exit", ""),
    ]
    
    for code, name, desc in options:
        if desc:
            print(f"  [{code}] {name:20} — {desc}")
        else:
            print(f"  [{code}] {name}")
    
    print()

def show_github_pages():
    """Show GitHub Pages deployment guide"""
    print(f"""
{Colors.BOLD}📦 GITHUB PAGES DEPLOYMENT{Colors.ENDC}

1. Create a GitHub account at github.com
2. Create a new repository named 'kernel-institute'
3. Run these commands:

   {Colors.OKBLUE}git init{Colors.ENDC}
   {Colors.OKBLUE}git add .{Colors.ENDC}
   {Colors.OKBLUE}git commit -m "Initial commit: Kernel Institute website"{Colors.ENDC}
   {Colors.OKBLUE}git remote add origin https://github.com/YOUR_USERNAME/kernel-institute.git{Colors.ENDC}
   {Colors.OKBLUE}git branch -M main{Colors.ENDC}
   {Colors.OKBLUE}git push -u origin main{Colors.ENDC}

4. Go to GitHub → Repository Settings → Pages
5. Select "Deploy from branch" → main branch
6. Your site will be live at:
   https://YOUR_USERNAME.github.io/kernel-institute

{Colors.WARNING}Note: Add custom domain in Settings → Pages if you have one{Colors.ENDC}
    """)

def show_netlify():
    """Show Netlify deployment guide"""
    print(f"""
{Colors.BOLD}📦 NETLIFY DEPLOYMENT{Colors.ENDC}

Option A: Drag & Drop (Easiest)
  1. Go to netlify.com
  2. Click "Add new site"
  3. Drag & drop the 'firstwebsite' folder
  4. Done! Your site is live in 30 seconds

Option B: With Git
  1. Install Netlify CLI: {Colors.OKBLUE}npm install -g netlify-cli{Colors.ENDC}
  2. Run: {Colors.OKBLUE}netlify deploy{Colors.ENDC}
  3. Select publish directory: current folder
  4. Your site is live!

{Colors.WARNING}Note: netlify.toml is already configured for SPA routing{Colors.ENDC}
    """)

def show_vercel():
    """Show Vercel deployment guide"""
    print(f"""
{Colors.BOLD}📦 VERCEL DEPLOYMENT{Colors.ENDC}

Option A: Web Dashboard
  1. Go to vercel.com
  2. Click "New Project"
  3. Import repository or upload files
  4. Deploy!

Option B: Command Line
  1. Install Vercel CLI: {Colors.OKBLUE}npm install -g vercel{Colors.ENDC}
  2. Run: {Colors.OKBLUE}vercel{Colors.ENDC}
  3. Follow prompts
  4. Your site is live!

{Colors.WARNING}Note: vercel.json is already configured for SPA routing{Colors.ENDC}
    """)

def show_traditional_hosting():
    """Show traditional hosting guide"""
    print(f"""
{Colors.BOLD}📦 TRADITIONAL HOSTING (cPanel, etc.){Colors.ENDC}

1. Upload files via FTP:
   - Use FileZilla or your host's FTP client
   - Connect to your server
   - Upload all files to 'public_html/' folder

2. Configure SPA routing:
   - The .htaccess file is included
   - It will automatically handle all routes
   - No additional configuration needed

3. Enable HTTPS:
   - Most hosts offer free SSL certificates
   - Check your control panel for "Auto-install SSL"

4. Custom domain:
   - Update your domain DNS settings
   - Point to your hosting provider's servers
   - May take 24-48 hours to propagate

{Colors.WARNING}Support: Contact your hosting provider for help{Colors.ENDC}
    """)

def show_documentation():
    """Show documentation"""
    print(f"""
{Colors.BOLD}📚 DOCUMENTATION FILES{Colors.ENDC}

Available guides:

  • {Colors.OKBLUE}README.md{Colors.ENDC} — Complete documentation
  • {Colors.OKBLUE}QUICKSTART.md{Colors.ENDC} — Quick reference
  • {Colors.OKBLUE}UPGRADE_SUMMARY.md{Colors.ENDC} — What's new
  • {Colors.OKBLUE}ARCHITECTURE.md{Colors.ENDC} — Site structure
  • {Colors.OKBLUE}TESTING_CHECKLIST.md{Colors.ENDC} — Test guide

Open any in your editor or browser to read more.
    """)

def main():
    """Main menu loop"""
    print_banner()
    
    if not check_files():
        print(f"{Colors.FAIL}❌ Please ensure all files are in place.{Colors.ENDC}")
        return
    
    while True:
        deployment_options()
        
        choice = input(f"{Colors.BOLD}Choose an option (0-5): {Colors.ENDC}").strip()
        
        if choice == "1":
            show_github_pages()
        elif choice == "2":
            show_netlify()
        elif choice == "3":
            show_vercel()
        elif choice == "4":
            show_traditional_hosting()
        elif choice == "5":
            show_documentation()
        elif choice == "0":
            print(f"\n{Colors.OKGREEN}Thank you for using Kernel Institute Website!{Colors.ENDC}\n")
            break
        elif choice.lower() == "test":
            # Hidden option: run local server
            run_local_server()
        else:
            print(f"{Colors.FAIL}❌ Invalid option. Try again.{Colors.ENDC}\n")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print(f"\n{Colors.WARNING}Exiting...{Colors.ENDC}")
        sys.exit(0)
