export default function AuthLayout({ title, description, children }) {
	return (
		<div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
			<div className="auth-content w-full max-w-md">
				<div className="mb-8 text-center">
					<h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
					<p className="mt-2 text-base text-zinc-500">{description}</p>
				</div>

				{children}

				{/* {footer && <div className="mt-6 text-center text-sm text-zinc-500">{footer}</div>} */}
			</div>
		</div>
	);
}
