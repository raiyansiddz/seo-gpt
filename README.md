# SEO GPT - AI-Powered Website SEO Analysis & Optimization Tool

A comprehensive, free AI-powered SEO audit tool that provides detailed website analysis and actionable insights to improve search engine rankings and visibility.

## 🚀 Features

- **Comprehensive SEO Analysis**: Complete website audit covering technical SEO, on-page optimization, and performance metrics
- **AI-Powered Insights**: Advanced analysis using modern web technologies and best practices
- **Real-time Reports**: Instant generation of detailed SEO reports with actionable recommendations
- **Modern UI/UX**: Clean, responsive interface built with React and Tailwind CSS
- **Performance Metrics**: Detailed scoring system for overall website health
- **Mobile-First Design**: Fully responsive design optimized for all devices

## 🛠️ Technology Stack

### Frontend Framework
- **React 18.3.1** - Modern React with hooks and functional components
- **TypeScript 5.8.3** - Type-safe development with full TypeScript support
- **Vite 5.4.19** - Fast build tool and development server

### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Radix UI** - Comprehensive component library for accessible UI components:
  - Dialog, Dropdown Menu, Popover, Tabs, Toast, Tooltip, and more
- **Lucide React 0.462.0** - Beautiful, customizable SVG icons
- **Class Variance Authority** - Type-safe component variants
- **Tailwind Merge** - Intelligent Tailwind class merging

### State Management & Data Fetching
- **TanStack React Query 5.83.0** - Powerful data synchronization for React
- **React Hook Form 7.61.1** - Performant forms with easy validation
- **Zod 3.25.76** - TypeScript-first schema validation

### Routing & Navigation
- **React Router DOM 6.30.1** - Declarative routing for React applications

### Additional Libraries
- **html2canvas 1.4.1** - Screenshot generation for reports
- **jsPDF 3.0.2** - PDF generation for downloadable reports
- **date-fns 3.6.0** - Modern JavaScript date utility library
- **Recharts 2.15.4** - Composable charting library for React
- **Sonner 1.7.4** - Opinionated toast component for React

### Development Tools
- **ESLint 9.32.0** - Code linting and quality assurance
- **PostCSS 8.5.6** - CSS transformation tool
- **Autoprefixer 10.4.21** - CSS vendor prefixing

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Radix UI + custom)
│   ├── AIChat.tsx      # AI chat interface component
│   ├── AuditForm.tsx   # Main audit form component
│   ├── AuditReport.tsx # Basic audit report display
│   ├── ComprehensiveAuditReport.tsx # Detailed audit report
│   ├── HeroSection.tsx # Landing page hero section
│   ├── IssuesPanel.tsx # SEO issues display panel
│   ├── MetricCard.tsx  # Individual metric display card
│   ├── ModernAuditReport.tsx # Modern styled audit report
│   └── ScoreGauge.tsx  # Circular score visualization
├── hooks/              # Custom React hooks
│   ├── use-mobile.tsx  # Mobile device detection
│   └── use-toast.ts    # Toast notification hook
├── lib/                # Utility functions
│   └── utils.ts        # Common utility functions
├── pages/              # Page components
│   ├── Index.tsx       # Main application page
│   └── NotFound.tsx    # 404 error page
├── services/           # Business logic and API services
│   └── auditService.ts # SEO audit logic and API calls
├── types/              # TypeScript type definitions
│   └── audit.ts        # Audit-related type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## 🔧 How It Works

### SEO Audit Process

1. **URL Input**: Users enter a website URL for analysis
2. **Data Fetching**: The application uses CORS proxy (`api.allorigins.win`) to fetch website content
3. **Content Parsing**: DOM parsing extracts metadata, structure, and content information
4. **Analysis Engine**: Comprehensive analysis covering:
   - **On-Page SEO**: Title tags, meta descriptions, heading structure, keyword optimization
   - **Technical SEO**: Mobile responsiveness, viewport configuration, robots.txt
   - **Content Analysis**: Word count, image optimization, alt text usage
   - **Structured Data**: Schema markup detection
   - **Security**: Basic security header analysis

### Scoring Algorithm

The tool uses a weighted scoring system:
- **Overall Health**: Combination of all factors (0-100 scale)
- **On-Page SEO**: Metadata quality, heading structure, content optimization
- **Technical SEO**: Mobile-friendliness, technical implementation
- **Content Quality**: Content depth, image optimization, accessibility
- **Security Score**: Security headers and best practices

### Report Generation

- **Interactive Dashboard**: Real-time score visualization with gauges and charts
- **Detailed Breakdown**: Category-specific analysis with actionable recommendations
- **Export Options**: PDF download capability for reports
- **Issue Prioritization**: Critical, major, and minor issues clearly categorized

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun runtime
- Modern web browser with JavaScript enabled

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd seo-gpt
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   # or
   bun run dev
   ```

4. **Open your browser**:
   Navigate to `http://localhost:8080`

### Build for Production

```bash
npm run build
# or
bun run build
```

### Preview Production Build

```bash
npm run preview
# or
bun run preview
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run lint` - Run ESLint for code quality
- `npm run preview` - Preview production build locally

## 🎨 UI Components

The application uses a comprehensive design system built on:

- **Radix UI Primitives**: Accessible, unstyled components
- **Custom Component Library**: Pre-styled components in `src/components/ui/`
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark/Light Mode**: Theme support with `next-themes`

## 🔍 SEO Features Analyzed

### Technical SEO
- Meta tags (title, description, keywords)
- Open Graph and Twitter Card metadata
- Viewport and mobile responsiveness
- Robots.txt and meta robots
- Structured data (JSON-LD)
- Image optimization and alt text

### Content Analysis
- Heading structure (H1-H6)
- Content length and quality
- Keyword density and distribution
- Internal and external linking
- Image-to-text ratio

### Performance Indicators
- Page structure analysis
- Content accessibility
- SEO best practices compliance
- Mobile-friendliness assessment

## 👨‍💻 Author

**Raiyan Siddique**
- Email: raiyansiddique1801@gmail.com
- Specialized in modern web development and SEO optimization

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 🔮 Future Enhancements

- Integration with Google PageSpeed Insights API
- Advanced keyword analysis and suggestions
- Competitor analysis features
- Historical tracking and progress monitoring
- Integration with Google Search Console
- Advanced accessibility auditing
- Performance optimization recommendations

---

*Built with ❤️ using modern web technologies for comprehensive SEO analysis and optimization.*
