/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			// Custom OKLCH colors from the original CSS
  			primary: {
  				DEFAULT: 'oklch(0.55 0.15 320)', // Toned down pink-purple
  				foreground: 'oklch(1 0 0)', // Pure white
  				dark: 'oklch(0.6 0.18 320)', // Softer neon pink for dark mode
  			},
  			secondary: {
  				DEFAULT: 'oklch(0.6 0.12 60)', // Softer yellow
  				foreground: 'oklch(0.15 0.02 280)', // Dark purple-gray
  				dark: 'oklch(0.65 0.15 60)', // Softer yellow for dark mode
  			},
  			accent: {
  				DEFAULT: 'oklch(0.5 0.15 200)', // Softer blue
  				foreground: 'oklch(1 0 0)', // Pure white
  				dark: 'oklch(0.55 0.18 200)', // Softer cyan for dark mode
  			},
  			background: {
  				DEFAULT: 'oklch(1 0 0)', // Pure white
  				dark: 'oklch(0.08 0.02 280)', // Dark with subtle purple
  			},
  			foreground: {
  				DEFAULT: 'oklch(0.15 0.02 280)', // Dark purple-gray
  				dark: 'oklch(0.95 0.02 320)', // Light with pink tint
  			},
  			card: {
  				DEFAULT: 'oklch(1 0 0)', // Pure white
  				foreground: 'oklch(0.15 0.02 280)', // Dark purple-gray
  				dark: 'oklch(0.1 0.02 280)', // Slightly lighter dark
  			},
  			popover: {
  				DEFAULT: 'oklch(1 0 0)', // Pure white
  				foreground: 'oklch(0.15 0.02 280)', // Dark purple-gray
  				dark: 'oklch(0.1 0.02 280)',
  			},
  			muted: {
  				DEFAULT: 'oklch(0.96 0.01 280)', // Light gray with purple tint
  				foreground: 'oklch(0.45 0.02 280)', // Medium gray
  				dark: 'oklch(0.12 0.02 280)',
  			},
  			destructive: {
  				DEFAULT: 'oklch(0.55 0.2 15)', // Softer red
  				foreground: 'oklch(1 0 0)', // Pure white
  				dark: 'oklch(0.6 0.2 15)', // Softer red for dark mode
  			},
  			border: {
  				DEFAULT: 'oklch(0.92 0.02 280)', // Light border
  				dark: 'oklch(0.18 0.02 280)',
  			},
  			input: {
  				DEFAULT: 'oklch(1 0 0)', // Pure white
  				dark: 'oklch(0.12 0.02 280)',
  			},
  			ring: {
  				DEFAULT: 'oklch(0.55 0.15 320 / 0.3)', // Softer ring
  				dark: 'oklch(0.6 0.18 320 / 0.4)',
  			},
  			chart: {
  				'1': 'oklch(0.55 0.15 320)', // Toned down pink
  				'2': 'oklch(0.5 0.15 200)', // Softer blue
  				'3': 'oklch(0.6 0.12 60)', // Softer yellow
  				'4': 'oklch(0.5 0.15 280)', // Purple
  				'5': 'oklch(0.5 0.15 120)', // Green
  			},
  			sidebar: {
  				DEFAULT: 'oklch(1 0 0)',
  				foreground: 'oklch(0.15 0.02 280)',
  				primary: 'oklch(0.55 0.15 320)',
  				'primary-foreground': 'oklch(1 0 0)',
  				accent: 'oklch(0.5 0.15 200)',
  				'accent-foreground': 'oklch(1 0 0)',
  				border: 'oklch(0.92 0.02 280)',
  				ring: 'oklch(0.55 0.15 320 / 0.3)',
  			}
  		},
  		fontFamily: {
  			sans: ['var(--font-poppins)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  			inter: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
  			mono: ['ui-monospace', 'SFMono-Regular', 'monospace'],
  		},
  		borderRadius: {
  			lg: '0.75rem', // Reduced border radius
  			md: 'calc(0.75rem - 2px)',
  			sm: 'calc(0.75rem - 4px)',
  			xl: 'calc(0.75rem + 4px)'
  		},
  		animation: {
  			'float': 'float 4s ease-in-out infinite',
  			'wiggle': 'wiggle 2s ease-in-out infinite',
  			'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
  		},
  		keyframes: {
  			float: {
  				'0%, 100%': { transform: 'translateY(0px)' },
  				'50%': { transform: 'translateY(-10px)' },
  			},
  			wiggle: {
  				'0%, 100%': { transform: 'rotate(0deg)' },
  				'25%': { transform: 'rotate(-2deg)' },
  				'75%': { transform: 'rotate(2deg)' },
  			},
  			'pulse-glow': {
  				'0%, 100%': { boxShadow: '0 0 15px rgba(139, 69, 19, 0.2)' },
  				'50%': { boxShadow: '0 0 25px rgba(139, 69, 19, 0.4)' },
  			},
  		},
  		backgroundImage: {
  			'funky-gradient': 'linear-gradient(135deg, oklch(0.45 0.15 320) 0%, oklch(0.4 0.15 200) 50%, oklch(0.5 0.12 60) 100%)',
  			'funky-gradient-2': 'linear-gradient(45deg, oklch(0.5 0.12 60) 0%, oklch(0.45 0.15 320) 50%, oklch(0.4 0.15 200) 100%)',
  			'text-gradient': 'linear-gradient(135deg, oklch(0.55 0.15 320), oklch(0.5 0.15 200), oklch(0.6 0.12 60))',
  			'dotted': 'radial-gradient(circle, oklch(0.85 0.02 280) 1px, transparent 1px)',
  			'dotted-dense': 'radial-gradient(circle, oklch(0.85 0.02 280) 1px, transparent 1px)',
  			'dotted-sparse': 'radial-gradient(circle, oklch(0.85 0.02 280) 1px, transparent 1px)',
  		},
  		backgroundSize: {
  			'dotted': '20px 20px',
  			'dotted-dense': '15px 15px',
  			'dotted-sparse': '30px 30px',
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}
