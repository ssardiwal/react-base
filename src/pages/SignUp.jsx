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
				const data = await signup({ ...formValues, rememberMe });
				console.log(data);
				toaster.success("Account created", {
					description: "You're signed in.",
				});
				navigate("/dashboard");
			} catch (error) {
				console.log(error);
			}
		},
	});

	return (
		<AuthLayout title="Create account" description="Sign up to get started">
			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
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
					autoComplete="current-password"
					placeholder="••••••••"
					value={values.password}
					onChange={handleChange}
					error={errors.password}
				></FormField>
				<FormField
					label="Confirm Password"
					name="confirmPassword"
					disabled={isSubmitting}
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

				<Button type="submit" className="w-full">
					{isSubmitting && <Spinner />}
					{isSubmitting ? "Creating account" : "Create account"}
				</Button>
			</form>

			<p className="mt-6 text-center text-sm text-zinc-500">
				Already have an account?{" "}
				<Link to="/login" className="font-medium hover:underline">
					Sign In
				</Link>
			</p>
		</AuthLayout>
	);
}
