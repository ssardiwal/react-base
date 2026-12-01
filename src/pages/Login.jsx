import { Link, useNavigate } from "react-router-dom";
import { Button, Checkbox, Spinner } from "@heroui/react";
import { validateLogin } from "../features/auth/validation.js";
import { FormField } from "../components/FormField.jsx";
import { useForm } from "../hooks/useForm.js";
import AuthLayout from "../components/AuthLayout.jsx";
import { login } from "../services/auth.js";
import { toaster } from "../services/toaster";
import { Sparkles } from "@gravity-ui/icons";
import { useState } from "react";

export default function Login() {
	const navigate = useNavigate();
	const [rememberMe, setRememberMe] = useState(false);

	const { values, errors, isSubmitting, handleChange, handleSubmit } = useForm({
		initialValues: { email: "s@gmail.com", password: "12312312312" },
		validate: validateLogin,
		onSubmit: async (formValues) => {
			if (isSubmitting) return;
			try {
				const data = await login(formValues, { rememberMe });
				navigate("/dashboard");
				const name = data?.user.firstName + " " + data?.user.lastName;
				toaster.info("Welcome back " + name, {
					description: "You're signed in.",
					icon: Sparkles,
				});
			} catch (error) {
				console.log(error);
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
