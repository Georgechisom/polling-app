# Polling App

A modern, real-time polling application built with Next.js, TypeScript, and Shadcn/ui components.

## Features

- 🗳️ **Easy Poll Creation** - Create polls with multiple options
- 📊 **Real-time Results** - Watch votes come in live
- 📱 **QR Code Sharing** - Share polls instantly with QR codes
- 🔐 **User Authentication** - Secure login and user management
- 🎨 **Modern UI** - Built with Shadcn/ui and Tailwind CSS
- 📱 **Responsive Design** - Works on all devices

## Project Structure

```
polling-app/
├── app/                    # Next.js App Router
│   ├── login/             # Authentication pages
│   │   └── page.tsx       # Login page
│   ├── polls/             # Poll-related pages
│   │   └── new/           # Create new poll
│   │       └── page.tsx   # New poll form page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── auth/                  # Authentication logic
│   └── auth-config.ts     # Auth configuration
├── components/            # React components
│   ├── ui/                # Shadcn/ui components
│   ├── PollForm.tsx       # Poll creation form
│   ├── VoteResult.tsx     # Vote results display
│   ├── QRCodeCard.tsx     # QR code sharing component
│   └── index.ts           # Component exports
├── lib/                   # Utility functions and types
│   ├── types.ts           # TypeScript type definitions
│   └── utils.ts           # Utility functions (Shadcn)
├── polls/                 # Poll business logic
│   └── poll-service.ts    # Poll service functions
├── votes/                 # Voting business logic
│   └── vote-service.ts    # Vote service functions
└── .env.example           # Environment variables template
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd polling-app
```

2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.example .env.local
```

4. Update the environment variables in `.env.local` with your configuration.

5. Run the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Components

### PollForm

A comprehensive form component for creating new polls with:

- Poll title and description
- Dynamic option management
- Form validation
- Draft saving capability

### VoteResult

Real-time results display featuring:

- Progress bars for each option
- Vote counts and percentages
- Leading option highlighting
- Live updates support

### QRCodeCard

QR code sharing component with:

- QR code generation placeholder
- URL copying functionality
- Social sharing integration
- Download options

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Authentication**: NextAuth.js (planned)
- **Database**: PostgreSQL (planned)

## Environment Variables

See `.env.example` for all required and optional environment variables:

- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Authentication secret key
- `NEXTAUTH_URL` - Application URL
- OAuth provider credentials (optional)
- Email service configuration (optional)

## Planned Features

- [ ] User authentication with NextAuth.js
- [ ] Database integration with Prisma
- [ ] Real-time voting with WebSockets
- [ ] QR code generation
- [ ] Email notifications
- [ ] Poll analytics and statistics
- [ ] Anonymous voting options
- [ ] Poll expiration and scheduling
- [ ] Export results to CSV/PDF
- [ ] Mobile app with React Native

## Development

### Adding New Components

1. Create component in `components/` directory
2. Add to `components/index.ts` for easy importing
3. Install any required Shadcn components:

```bash
npx shadcn@latest add [component-name]
```

### Code Style

- Use TypeScript for all new files
- Follow the existing component patterns
- Use Shadcn/ui components when possible
- Implement proper error handling
- Add JSDoc comments for complex functions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
