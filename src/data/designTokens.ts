/**
 * Design Tokens: Standardized CSS values and design system configuration
 * Daybreak Iris - Light, calming design system
 */

export const designTokens = {
	// Color System - Daybreak Iris Palette
	colors: {
		page: '#f8f7f3',
		surface: '#fffefa',
		surfaceStrong: '#e8e3ed',
		brand: '#67528a',
		brandSoft: 'rgba(103, 82, 138, 0.1)',
		secondary: '#4f7f75',
		secondarySoft: 'rgba(79, 127, 117, 0.12)',
		accent: '#67528a',
		accentSoft: 'rgba(103, 82, 138, 0.06)',
		accentText: '#584475',
		// Typography
		ink: '#292735',
		muted: '#686572',
		line: '#c8c2cf',
		lineSoft: 'rgba(55, 47, 66, 0.12)',
		headerBg: 'rgba(248, 247, 243, 0.92)',
		buttonInk: '#ffffff',
		sectionTint: '#efedf3',
		overlay: 'rgba(41, 39, 53, 0.28)',
	},

	// Shadows
	shadows: {
		soft: '0 4px 20px rgba(55, 47, 66, 0.08)',
		medium: '0 18px 56px rgba(55, 47, 66, 0.12)',
		brand: '0 8px 28px rgba(103, 82, 138, 0.2)',
	},

	// Typography
	typography: {
		fontBody: "'Inter', 'Manrope', sans-serif",
		fontDisplay: "'Cormorant Garamond', serif",
	},

	// Spacing
	spacing: {
		xs: '0.25rem',
		sm: '0.5rem',
		md: '1rem',
		lg: '1.5rem',
		xl: '2rem',
		xxl: '3rem',
		xxxl: '4rem',
	},

	// Border Radius
	borderRadius: {
		sm: '0.375rem',
		md: '0.5rem',
		lg: '0.75rem',
		xl: '1rem',
		full: '9999px',
	},

	// Header Heights
	headerHeights: {
		mobile: '4.5rem',
		desktop: '5.5rem',
	},

	// Transitions
	transitions: {
		fast: '300ms ease',
		normal: '400ms ease',
		slow: '500ms ease',
		easing: {
			easeOut: 'cubic-bezier(0.16,1,0.3,1)',
		},
	},
};

export type DesignTokens = typeof designTokens;
