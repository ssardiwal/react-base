// src/components/FormField.jsx
import { FieldError, Input, Label, TextField } from "@heroui/react";
import { useState } from "react";
import { Button, InputGroup } from "@heroui/react";
import { Eye, EyeSlash, CircleExclamation } from "@gravity-ui/icons";

export function FormField({ label, error, ...inputProps }) {
	const isPassword = inputProps?.name.toLowerCase()?.includes("password");
	const [isVisible, setIsVisible] = useState(false);
	return (
		<>
			<TextField isInvalid={Boolean(error)}>
				<Label>{label}</Label>
				{isPassword ? (
					<InputGroup>
						<InputGroup.Input {...inputProps} type={isVisible ? "text" : "password"} />
						<InputGroup.Suffix className="pe-0">
							<Button
								isDisabled={inputProps.disabled}
								isIconOnly
								aria-label={isVisible ? "Hide password" : "Show password"}
								size="sm"
								variant="ghost"
								onPress={() => setIsVisible(!isVisible)}
							>
								{isVisible ? <Eye className="size-4" /> : <EyeSlash className="size-4" />}
							</Button>
						</InputGroup.Suffix>
					</InputGroup>
				) : (
					<Input {...inputProps} />
				)}
				<FieldError className="fieldErrorBlock">
					<CircleExclamation />
					{error}
				</FieldError>
			</TextField>
		</>
	);
}
