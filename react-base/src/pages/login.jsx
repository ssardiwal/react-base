import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button, Card, Input, Label, TextField, toast } from "@heroui/react";

export default function Login() {
	const [form, setForm] = useState({ email: "sagarsardiwal1@gmail.com", password: "1234" });
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);
		await new Promise((r) => setTimeout(r, 800)); // replace with API call
		setLoading(false);
		toast("Logged in");
	};
	useEffect(() => {
		toast.success("use Effect Block 2");
	}, []);

	return (
		<div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-violet-50 via-white to-blue-50 px-4 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900">
			<Card className="w-full max-w-md p-8 shadow-xl">
				<Card.Header className="mb-6 text-center">
					<Card.Title className="text-2xl font-semibold">Welcome back</Card.Title>
					<Card.Description>Sign in to continue to your account</Card.Description>
				</Card.Header>

				<Card.Content>
					<form onSubmit={handleSubmit} className="flex flex-col gap-5">
						<TextField isRequired>
							<Label>Email</Label>
							<Input
								type="email"
								placeholder="you@example.com"
								value={form.email}
								onChange={(e) => setForm({ ...form, email: e.target.value })}
							/>
						</TextField>

						<TextField isRequired>
							<Label>Password</Label>
							<Input
								type="password"
								placeholder="••••••••"
								value={form.password}
								onChange={(e) => setForm({ ...form, password: e.target.value })}
							/>
						</TextField>

						<Button type="submit" isDisabled={loading} className="w-full">
							{loading ? "Signing in..." : "Sign in"}
						</Button>
					</form>

					<p className="mt-6 text-center text-sm text-zinc-500">
						Don't have an account?{" "}
						<Link to="/signup" className="font-medium text-blue-600 hover:underline">
							Create account
						</Link>
					</p>
				</Card.Content>
			</Card>
		</div>
	);
}
