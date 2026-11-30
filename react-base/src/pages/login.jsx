// src/pages/Login.jsx
import { useForm } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Card, toast } from "@heroui/react";
import { validateLogin } from "../features/auth/validation.js";
import { FormField } from "../components/FormField.jsx";

export default function Login() {
	const navigate = useNavigate();

	const login = () => {
		setTimeout(() => true, 1000);
	};

	const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm({
		initialValues: { email: "", password: "" },
		validate: validateLogin,
		onSubmit: async (formValues) => {
			try {
				await login(formValues);
				toast.success("Logged in");
				navigate("/dashboard");
			} catch {
				toast.danger("Something went wrong. Please try again.");
			}
		},
	});

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 dark:bg-zinc-950">
			<Card className="w-full max-w-md p-8 shadow-xl">
				<Card.Header className="mb-6 text-center">
					<Card.Title className="text-2xl font-semibold">Welcome back</Card.Title>
					<Card.Description>Sign in to continue to your account</Card.Description>
				</Card.Header>

				<Card.Content>
					<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
						<FormField
							label="Email"
							name="email"
							type="email"
							autoComplete="email"
							placeholder="you@example.com"
							value={values.email}
							onChange={handleChange}
							error={errors.email}
						/>

						<FormField
							name="password"
							type="password"
							autoComplete="current-password"
							placeholder="••••••••"
							value={values.password}
							onChange={handleChange}
						></FormField>

						<Button type="submit" isDisabled={isSubmitting} className="w-full">
							{isSubmitting ? "Signing in..." : "Sign in"}
						</Button>
					</form>

					<p className="mt-6 text-center text-sm text-zinc-500">
						Don't have an account?{" "}
						<Link to="/signup" className="font-medium hover:underline">
							Create account
						</Link>
					</p>
				</Card.Content>
			</Card>
		</div>
	);
}
