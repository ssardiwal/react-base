import { useNavigate } from "react-router-dom";
import { Button, Card, toast } from "@heroui/react";
import { useState } from "react";

export default function Dashboard() {
	const navigate = useNavigate();

	const [user, setUserDetails] = useState({
		email: "dummy email",
		name: "Dummy Users",
	});
	const handleLogout = () => {
		setUserDetails({});
		toast("Logged out");
		navigate("/login", { replace: true });
	};

	return (
		<div className="min-h-screen px-4 py-12">
			<div className="mx-auto flex max-w-4xl flex-col gap-8">
				<header className="flex items-center justify-between">
					<div>
						<h1 className="text-2xl font-semibold">Dashboard</h1>
						<p className="text-sm text-zinc-500">{user?.email}</p>
					</div>
					<Button onPress={handleLogout}>Log out</Button>
				</header>

				<div className="grid gap-6 sm:grid-cols-2">
					<Card className="p-6">
						<Card.Header>
							<Card.Title>Welcome</Card.Title>
							<Card.Description>You're signed in and ready to go.</Card.Description>
						</Card.Header>
					</Card>

					<Card className="p-6">
						<Card.Header>
							<Card.Title>Account</Card.Title>
							<Card.Description>Signed in as {user?.email}</Card.Description>
						</Card.Header>
					</Card>
				</div>
			</div>
		</div>
	);
}
