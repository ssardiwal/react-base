import { useForm } from "../hooks/useForm";
import { Link, useNavigate } from "react-router-dom";
import { Button, Card, toast } from "@heroui/react";
import { validateSignup } from "../features/auth/validation.js";
import { FormField } from "../components/FormField.jsx";

export default function SignUp() {
	const navigate = useNavigate();

	const createAccount = () => {
		setTimeout(() => true, 1000);
	};

	const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm({
		initialValues: { email: "", password: "", confirmPassword: "" },
		validate: validateSignup,
		onSubmit: async (formValues) => {
			try {
				await createAccount(formValues);
				toast.success("Account Creatad ");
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
							label="Password"
							name="password"
							autoComplete="current-password"
							placeholder="••••••••"
							value={values.password}
							onChange={handleChange}
							error={errors.password}
						></FormField>
						<FormField
							label="Confirm Password"
							name="confirmPassword"
							placeholder="••••••••"
							value={values.confirmPassword}
							onChange={handleChange}
							error={errors.confirmPassword}
						></FormField>

						<Button type="submit" isDisabled={isSubmitting} className="w-full">
							{isSubmitting ? "Creating account ..." : "Create account"}
						</Button>
					</form>

					<p className="mt-6 text-center text-sm text-zinc-500">
						Already have an account?{" "}
						<Link to="/signin" className="font-medium hover:underline">
							Sign in
						</Link>
					</p>
				</Card.Content>
			</Card>
		</div>
	);
}
