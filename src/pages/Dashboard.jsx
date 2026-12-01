import { useNavigate } from "react-router-dom";
import { Button, Card, toast } from "@heroui/react";
import { useEffect } from "react";
import { getUserDetails, logout } from "../services/auth";

export default function Dashboard() {
	const navigate = useNavigate();
	const userDetails = getUserDetails();

	useEffect(() => {
		console.log("call dashboard api");
	}, []);
	const handleLogout = () => {
		logout();
		toast("Logged out");
		navigate("/login", { replace: true });
	};

	return (
		<div className="min-h-screen px-4 py-12">
			<div className="mx-auto flex max-w-4xl flex-col gap-8">
				<header className="flex items-center justify-between">
					<div>
						<h1 className="text-2xl font-semibold">Dashboard</h1>
						<p className="text-sm text-zinc-500">{userDetails?.email}</p>
					</div>
					<Button onPress={handleLogout}>Log out</Button>
				</header>

				<div className="grid gap-6 sm:grid-cols-2">
					<Card className="p-6">
						<Card.Header>
							<Card.Title>Welcome back {userDetails?.firstName}</Card.Title>
							<Card.Description>You're signed in and ready to go.</Card.Description>
						</Card.Header>
					</Card>

					<Card className="p-6">
						<Card.Header>
							<Card.Title>Account</Card.Title>
							<Card.Description>Signed in as {userDetails?.email}</Card.Description>
						</Card.Header>
					</Card>
				</div>
			</div>
		</div>
	);
}
