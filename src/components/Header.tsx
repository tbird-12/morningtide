import { useState, useEffect, useRef, useCallback } from 'react';
import { Mail } from 'lucide-react';
import { contactInfo } from '../data';
import logoLight from '../assets/logo-dark.jpg';

interface NavItem {
	label: string;
	href: string;
}

const navigation: NavItem[] = [
	{ label: 'Evaluations', href: '/specialties' },
	{ label: 'Fees & Process', href: '/fees-and-process' },
	{ label: 'About Dr. Cornett', href: '/about' },
	{ label: 'For Clinicians', href: '/clinician-consultation' },
];

const isActivePath = (currentPath: string, href: string) =>
	currentPath === href || (href !== '/' && currentPath.startsWith(`${href}/`));

function MobileNav({ currentPath, open, onClose }: { currentPath: string; open: boolean; onClose: () => void }) {
	const panelRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement | null>(null);

	useEffect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	useEffect(() => {
		if (open) {
			triggerRef.current = document.activeElement as HTMLButtonElement;
			const firstFocusable = panelRef.current?.querySelector<HTMLElement>('a[href], button:not([disabled])');
			firstFocusable?.focus();
		} else if (triggerRef.current) {
			triggerRef.current.focus();
		}
	}, [open]);

	useEffect(() => {
		if (!open) return;
		const handler = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose();
				return;
			}

			if (e.key === 'Tab' && panelRef.current) {
				const focusable = Array.from(
					panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
				).filter((el) => el.offsetParent !== null);
				if (focusable.length === 0) return;
				const first = focusable[0];
				const last = focusable[focusable.length - 1];
				if (e.shiftKey && document.activeElement === first) {
					e.preventDefault();
					last.focus();
				} else if (!e.shiftKey && document.activeElement === last) {
					e.preventDefault();
					first.focus();
				}
			}
		};

		window.addEventListener('keydown', handler);
		return () => window.removeEventListener('keydown', handler);
	}, [open, onClose]);

	return (
		<>
			<div
				className="fixed inset-0 z-40 backdrop-blur-md lg:hidden"
				style={{
					background: 'linear-gradient(180deg, rgba(250, 246, 239, 0.72) 0%, rgba(244, 237, 225, 0.92) 100%)',
					opacity: open ? 1 : 0,
					pointerEvents: open ? 'auto' : 'none',
					transition: 'opacity 320ms cubic-bezier(0.16,1,0.3,1)',
				}}
				onClick={onClose}
				aria-hidden="true"
			/>

			<div
				id="mobile-navigation"
				ref={panelRef}
				role="dialog"
				aria-label="Navigation menu"
				aria-modal="true"
				className="fixed z-50 max-h-[calc(100dvh-var(--header-height-mobile)-env(safe-area-inset-top,0px)-1.5rem)] overflow-y-auto rounded-3xl border border-line-soft bg-surface/95 ring-1 ring-inset ring-line-soft backdrop-blur-2xl lg:hidden"
				style={{
					top: 'calc(var(--header-height-mobile) + env(safe-area-inset-top, 0px) + 0.5rem)',
					left: '0.75rem',
					right: '0.75rem',
					opacity: open ? 1 : 0,
					transform: open ? 'translateY(0) scale(1)' : 'translateY(-16px) scale(0.985)',
					pointerEvents: open ? 'auto' : 'none',
					transition: 'opacity 320ms cubic-bezier(0.16,1,0.3,1), transform 320ms cubic-bezier(0.16,1,0.3,1)',
					boxShadow: open ? '0 34px 82px rgba(30, 18, 8, 0.2)' : 'none',
				}}
				aria-hidden={!open}
				inert={open ? undefined : true}
			>
				<div className="flex h-full flex-col">
					<div className="border-b border-line-soft px-5 pt-5 pb-4">
						<p className="text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-brand/80">Navigation</p>
						<p className="mt-2 text-lg font-semibold text-ink">Morningtide sections</p>
					</div>

					<div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
						{navigation.map((item) => (
							<a
								key={item.href}
								className={`flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 text-sm font-semibold shadow-soft transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
									isActivePath(currentPath, item.href)
										? 'border-brand/35 bg-brand-soft text-ink'
										: 'border-line-soft bg-page text-muted hover:border-brand/20 hover:text-ink'
								}`}
								href={item.href}
								onClick={onClose}
								aria-current={isActivePath(currentPath, item.href) ? 'page' : undefined}
							>
								<span>{item.label}</span>
								<span aria-hidden="true" className="text-base text-brand/75">
									→
								</span>
							</a>
						))}
					</div>

					<div className="space-y-3 border-t border-line-soft px-4 pt-4 pb-5">
						<a
							className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-button-ink shadow-brand transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
							href="/#contact"
							onClick={onClose}
						>
							Request a consultation
						</a>

						<a
							className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-line-soft bg-surface px-5 py-3 text-sm font-semibold text-ink shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
							href={`mailto:${contactInfo.email}`}
							onClick={onClose}
						>
							<Mail className="h-4 w-4" aria-hidden="true" />
							{contactInfo.email}
						</a>
					</div>
				</div>
			</div>
		</>
	);
}

export default function Header({ currentPath }: { currentPath: string }) {
	const [mobileOpen, setMobileOpen] = useState(false);
	const closeMobile = useCallback(() => setMobileOpen(false), []);

	return (
		<>
			<header className="sticky top-0 left-0 right-0 z-60 border-b border-line-soft bg-(--color-header-bg) backdrop-blur-xl">
				{/* ── Desktop ── */}
				<div className="mx-auto hidden max-w-7xl items-center justify-between px-4 py-3 lg:flex lg:px-8">
					{/* Logo + brand name */}
					<a
						href="/"
						className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
						aria-label="Morningtide home"
					>
						<figure className="h-10 w-10 overflow-hidden rounded-xl border border-line-soft shadow-soft">
							<img
								src={logoLight.src}
								alt="Morningtide Logo"
								width={logoLight.width}
								height={logoLight.height}
								className="h-full w-full object-cover"
								loading="eager"
								fetchPriority="high"
							/>
						</figure>
						<span className="text-sm font-black uppercase tracking-[0.18em] text-ink">
							Morningtide
							<span className="mt-0.5 block text-[0.55rem] font-semibold tracking-[0.16em] text-muted">
								Neurodivergent Evaluations
							</span>
						</span>
					</a>

					{/* Nav links + CTA */}
					<div className="flex items-center gap-1">
						<nav aria-label="Primary" className="flex items-center gap-0.5">
							{navigation.map((item) => (
								<a
									key={item.href}
									href={item.href}
									className={`inline-flex min-h-11 items-center rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
										isActivePath(currentPath, item.href)
											? 'bg-brand-soft text-ink'
											: 'text-muted hover:bg-section-tint hover:text-ink'
									}`}
									aria-current={isActivePath(currentPath, item.href) ? 'page' : undefined}
								>
									{item.label}
								</a>
							))}
						</nav>
						<a
							className="ml-3 inline-flex min-h-11 items-center rounded-full bg-[linear-gradient(135deg,var(--color-brand),var(--color-secondary))] px-5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-button-ink shadow-brand transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
							href="/#contact"
						>
							Request a consultation
						</a>
					</div>
				</div>

				{/* ── Mobile ── */}
				<div className="lg:hidden">
					<div className="flex h-[calc(var(--header-height-mobile)+env(safe-area-inset-top,0px))] items-end px-3 pb-2">
						<div className="flex h-[calc(var(--header-height-mobile)-0.5rem)] w-full items-center justify-between rounded-3xl border border-line-soft bg-surface/90 px-3 shadow-medium ring-1 ring-inset ring-line-soft backdrop-blur-2xl">
							<a
								className="group flex min-w-0 items-center gap-3"
								href="/"
								aria-label="Morningtide home"
							>
								<figure className="h-9 w-9 overflow-hidden rounded-xl border border-line-soft shadow-soft">
									<img
										src={logoLight.src}
										alt="Morningtide Logo"
										width={logoLight.width}
										height={logoLight.height}
										className="h-full w-full object-cover"
										loading="eager"
										fetchPriority="high"
									/>
								</figure>
								<span className="text-sm font-black uppercase tracking-[0.18em] text-ink">Morningtide</span>
							</a>

							<button
								type="button"
								className="inline-flex min-h-9 min-w-20 items-center justify-center gap-2 rounded-full border border-line-soft bg-page px-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-all duration-300 hover:border-brand/30 hover:bg-section-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
								aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
								aria-expanded={mobileOpen}
								aria-controls="mobile-navigation"
								onClick={() => setMobileOpen((prev) => !prev)}
							>
								<span className="relative inline-flex h-4 w-4 flex-col items-center justify-center gap-1">
									<span
										className={`h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${mobileOpen ? 'translate-y-1.5 rotate-45' : ''}`}
									/>
									<span
										className={`h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`}
									/>
									<span
										className={`h-0.5 w-4 rounded-full bg-current transition-all duration-300 ${mobileOpen ? '-translate-y-1.5 -rotate-45' : ''}`}
									/>
								</span>
								Menu
							</button>
						</div>
					</div>
				</div>
			</header>

			<MobileNav currentPath={currentPath} open={mobileOpen} onClose={closeMobile} />
		</>
	);
}
