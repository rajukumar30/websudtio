# Aureon Web Studio - Premium Agency Website

A modern, high-converting agency website built with Next.js, featuring premium design aesthetics with a charcoal and gold color palette.

## Features

- ✨ **Premium Design**: Unique charcoal and gold color palette with smooth animations
- 📱 **Fully Responsive**: Mobile-first design that works on all devices
- ⚡ **Fast Performance**: Built with Next.js for optimal performance
- 🎨 **Modern UI/UX**: Smooth animations with Framer Motion
- 📧 **Contact Forms**: Integrated contact form and booking system with email delivery
- 💬 **WhatsApp Integration**: Floating WhatsApp button and pre-filled messages
- 🎯 **SEO Optimized**: Proper meta tags and semantic HTML
- 🚀 **Production Ready**: Clean, scalable code architecture

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Email**: Nodemailer
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Email account for form submissions (Gmail recommended)

### Installation

1. **Clone the repository** (if needed)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   
   Create a `.env.local` file in the root directory:
   ```bash
   # Email Configuration
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-gmail-app-password
   EMAIL_FROM=Aureon Web Studio <noreply@aureonweb.studio>
   EMAIL_TO=hello@aureonweb.studio
   ```

   **Important**: For Gmail, you need to:
   - Enable 2-factor authentication
   - Generate an App Password (not your regular password)
   - Go to: https://myaccount.google.com/apppasswords
   - Use the generated 16-character password as `EMAIL_PASSWORD`

4. **Update site configuration**:
   
   Edit `lib/constants.ts` to update:
   - WhatsApp number
   - Email address
   - Social media links
   - Agency name (if different from "Aureon Web Studio")

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## Configuration

### Update Contact Information

Edit `lib/constants.ts`:

```typescript
export const SITE_CONFIG = {
  name: "Your Agency Name",
  whatsapp: "+919876543210", // Your WhatsApp number
  email: "your@email.com",
  phone: "+91 98765 43210",
  // ... other settings
};
```

### Email Setup

The website uses Nodemailer for email delivery. Configure your email settings in the API routes:

- `app/api/contact/route.ts` - Contact form submissions
- `app/api/booking/route.ts` - Call booking confirmations

Both routes send emails to your configured address and confirmation emails to clients.

### WhatsApp Integration

Update the WhatsApp number in `lib/constants.ts`:

```typescript
whatsapp: "+919876543210", // Format: country code + number
```

## Project Structure

```
├── app/
│   ├── api/           # API routes for form handling
│   ├── contact/       # Contact page
│   ├── projects/      # Projects portfolio page
│   ├── layout.tsx     # Root layout with SEO
│   └── page.tsx       # Home page
├── components/
│   ├── home/          # Home page sections
│   ├── contact/       # Contact form components
│   ├── layout/        # Header, Footer
│   └── ui/            # Reusable UI components
├── lib/
│   ├── animations.ts  # Framer Motion variants
│   ├── constants.ts   # Site configuration
│   └── utils.ts       # Utility functions
└── data/
    └── projects.ts    # Projects data
```

## Customization

### Colors

Edit `tailwind.config.ts` to change the color palette:

```typescript
colors: {
  charcoal: { ... },  // Background colors
  gold: { ... },      // Accent colors
}
```

### Services & Pricing

Update services and pricing in `lib/constants.ts`:

```typescript
services: [...],
starterPackage: { ... },
```

### Projects

Update portfolio projects in `data/projects.ts`:

```typescript
export const projects: Project[] = [
  {
    id: "1",
    title: "Your Project",
    // ... project details
  },
];
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

The app can be deployed on any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Support

For issues or questions, please open an issue in the repository or contact the development team.

## License

This project is proprietary and confidential.

---

Built with ❤️ using Next.js and Tailwind CSS
