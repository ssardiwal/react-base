import { useNavigate } from "react-router-dom";
import { Button, Card } from "@heroui/react";
import { getUserDetails, logout } from "../services/auth";
import { Sparkles } from "@gravity-ui/icons";
import { APP_NAME } from "../config/constants.js";

export default function Dashboard() {
	const navigate = useNavigate();
	const userDetails = getUserDetails();

	const handleLogout = () => {
		logout(navigate);
	};

	return (
		<main className="app-page min-h-screen px-4 py-8 text-foreground sm:px-6 sm:py-12">
			<div className="mx-auto max-w-5xl">
				<header className="mb-12 flex items-center justify-between gap-4">
					<div className="flex items-center gap-3 text-sm font-semibold">
						<span className="flex size-10 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-sm">
							<Sparkles className="size-5" />
						</span>
						<span>{APP_NAME}</span>
					</div>
					<Button variant="outline" onPress={handleLogout}>
						Log out
					</Button>
				</header>

				<section className="mb-8">
					<p className="mb-2 text-sm font-medium text-accent">Your workspace</p>
					<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Dashboard</h1>
					<p className="mt-2 text-muted">A quick overview of your account.</p>
				</section>

				<div className="grid gap-5 sm:grid-cols-2">
					<Card className="gap-6 border border-border/70 p-6 shadow-lg sm:p-8">
						<Card.Header className="gap-2">
							<p className="text-xs font-semibold tracking-widest text-accent uppercase">
								Overview
							</p>
							<Card.Title className="text-2xl font-semibold tracking-tight">
								Welcome back{userDetails?.firstName ? `, ${userDetails.firstName}` : ""}
							</Card.Title>
							<Card.Description className="text-sm">
								You're signed in and ready to go.
							</Card.Description>
						</Card.Header>
					</Card>

					<Card className="gap-6 border border-border/70 p-6 shadow-lg sm:p-8">
						<Card.Header className="gap-2">
							<p className="text-xs font-semibold tracking-widest text-muted uppercase">
								Account
							</p>
							<Card.Title className="text-xl font-semibold tracking-tight">
								Account details
							</Card.Title>
							<Card.Description className="text-sm">
								Your current sign-in identity.
							</Card.Description>
						</Card.Header>
						<Card.Content className="rounded-2xl bg-surface-secondary px-4 py-3">
							<p className="text-xs font-medium text-muted">Email address</p>
							<p className="mt-1 break-all text-sm font-medium text-foreground">
								{userDetails?.email ?? "Not available"}
							</p>
						</Card.Content>
					</Card>
				</div>
			</div>
		</main>
	);
}
