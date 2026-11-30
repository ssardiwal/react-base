import { Link, useNavigate } from "react-router-dom";
import { Button, toast, Spinner } from "@heroui/react";
import { validateSignIn } from "../features/auth/validation.js";
import { FormField } from "../components/FormField.jsx";
import { useForm } from "../hooks/useForm.js";
import { apiClient } from "../lib/apiClient.js";
import AuthLayout from "../components/AuthLayout.jsx";
import { endpoints } from "../config/constants.js";

export default function SignIn() {
	const navigate = useNavigate();

	const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm({
		initialValues: { email: "", password: "" },
		validate: validateSignIn,
		onSubmit: async (formValues) => {
			if (isSubmitting) return;
			try {
				const data = await apiClient(endpoints?.auth?.login, formValues);
				console.log(data);
				navigate("/dashboard");
				toast.success("Logged in " + formValues.email);
			} catch {
				toast.danger("Something went wrong. Please try again.");
			}
		},
	});

	return (
		<AuthLayout title="Welcome back" description="Sign in to continue to your account">
			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
				<FormField
					label="Email"
					name="email"
					type="email"
					disabled={isSubmitting}
					autoComplete="email"
					placeholder="you@example.com"
					value={values.email}
					onChange={handleChange}
					error={errors.email}
				/>

				<FormField
					label="Password"
					name="password"
					type="password"
					disabled={isSubmitting}
					autoComplete="current-password"
					placeholder="••••••••"
					value={values.password}
					onChange={handleChange}
					error={errors.password}
				></FormField>

				<Button type="submit" className="w-full">
					{isSubmitting && <Spinner size="sm" className="text-white" />}
					{isSubmitting ? "Please wait" : "Sign in"}
				</Button>
			</form>

			<p className="mt-6 text-center text-sm text-zinc-500">
				Don't have an account?{" "}
				<Link to="/signup" className="font-medium hover:underline">
					Create account
				</Link>
			</p>
		</AuthLayout>
	);
}
