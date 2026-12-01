import { useForm } from "../hooks/useForm.js";
import { Link, useNavigate } from "react-router-dom";
import { Button, Checkbox, Spinner } from "@heroui/react";
import { validateSignup } from "../features/auth/validation.js";
import { FormField } from "../components/FormField.jsx";
import AuthLayout from "../components/AuthLayout.jsx";
import { signup } from "../services/auth.js";
import { toaster } from "../services/toaster";
import { useState } from "react";

export default function SignUp() {
	const navigate = useNavigate();
	const [rememberMe, setRememberMe] = useState(false);

	const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm({
		initialValues: { email: "", password: "", confirmPassword: "" },
		validate: validateSignup,
		onSubmit: async (formValues) => {
			if (isSubmitting) return;
			try {
				await signup({ ...formValues, rememberMe });
				toaster.success("Account created", {
					description: "You're signed in.",
				});
				navigate("/dashboard");
			} catch (error) {
				toaster.error("Account creation failed", {
					description: error instanceof Error ? error.message : "Please try again.",
				});
			}
		},
	});

	return (
		<AuthLayout title="Create account" description="Sign up to get started">
			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
				<FormField
					label="Email"
					name="email"
					disabled={isSubmitting}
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
					disabled={isSubmitting}
					autoComplete="new-password"
					placeholder="••••••••"
					value={values.password}
					onChange={handleChange}
					error={errors.password}
				></FormField>
				<FormField
					label="Confirm Password"
					name="confirmPassword"
					disabled={isSubmitting}
					autoComplete="new-password"
					placeholder="••••••••"
					value={values.confirmPassword}
					onChange={handleChange}
					error={errors.confirmPassword}
				></FormField>

				<Checkbox
					name="rememberMe"
					isSelected={rememberMe}
					onChange={setRememberMe}
					isDisabled={isSubmitting}
				>
					<Checkbox.Content>
						<Checkbox.Control>
							<Checkbox.Indicator />
						</Checkbox.Control>
						Remember me
					</Checkbox.Content>
				</Checkbox>

				<Button type="submit" size="lg" fullWidth>
					{isSubmitting && <Spinner size="sm" className="text-white" />}
					{isSubmitting ? "Creating account" : "Create account"}
				</Button>
			</form>

			<p className="m-0 text-center text-sm text-muted">
				Already have an account?{" "}
				<Link to="/login" className="font-medium text-accent underline-offset-4 hover:underline">
					Sign In
				</Link>
			</p>
		</AuthLayout>
	);
}
