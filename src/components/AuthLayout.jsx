import { Card } from "@heroui/react";
import { Sparkles } from "@gravity-ui/icons";
import { APP_NAME } from "../config/constants.js";

export default function AuthLayout({ title, description, children }) {
	return (
		<main className="app-page flex min-h-screen flex-col items-center justify-center px-4 py-10 text-foreground sm:px-6">
			<div className="auth-content w-full max-w-md">
				<div className="mb-6 flex justify-center">
					<div className="flex items-center gap-3 text-sm font-semibold">
						<span className="flex size-10 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-sm">
							<Sparkles className="size-5" />
						</span>
						<span>{APP_NAME}</span>
					</div>
				</div>

				<Card className="gap-6 border border-border/70 p-6 shadow-lg sm:p-8">
					<Card.Header className="items-center gap-2 text-center">
						<Card.Title
							render={(props) => <h1 {...props} />}
							className="text-2xl font-semibold tracking-tight sm:text-3xl"
						>
							{title}
						</Card.Title>
						<Card.Description className="max-w-sm text-sm">{description}</Card.Description>
					</Card.Header>
					<Card.Content className="gap-6">{children}</Card.Content>
				</Card>

				<p className="mt-6 text-center text-xs text-muted">
					A secure starting point for your React app.
				</p>
			</div>
		</main>
	);
}
