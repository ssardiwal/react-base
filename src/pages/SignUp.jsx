import { useForm } from "../hooks/useForm.js";
import { Link, useNavigate } from "react-router-dom";
import { Button, toast, Spinner } from "@heroui/react";
import { validateSignup } from "../features/auth/validation.js";
import { FormField } from "../components/FormField.jsx";
import AuthLayout from "../components/AuthLayout.jsx";

export default function SignUp() {
	const navigate = useNavigate();

	const createAccount = () => {
		setTimeout(() => true, 1000);
	};

	const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm({
		initialValues: { email: "", password: "", confirmPassword: "" },
		validate: validateSignup,
		onSubmit: async (formValues) => {
			if (isSubmitting) return;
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
		<AuthLayout title="Create account" description="Sign up to get started">
			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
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

				<Button type="submit" className="w-full">
					{isSubmitting && <Spinner />}
					{isSubmitting ? "Creating account" : "Create account"}
				</Button>
			</form>

			<p className="mt-6 text-center text-sm text-zinc-500">
				Already have an account?{" "}
				<Link to="/signin" className="font-medium hover:underline">
					Sign In
				</Link>
			</p>
		</AuthLayout>
	);
}
