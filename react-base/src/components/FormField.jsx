// src/components/FormField.jsx
import { FieldError, Input, Label, TextField } from "@heroui/react";

export function FormField({ error, ...inputProps }) {
	return (
		<>
			<TextField isInvalid={Boolean(error)}>
				<Label>{inputProps.label}</Label>
				<Input {...inputProps} />
				<FieldError>{error}</FieldError>
			</TextField>
		</>
	);
}
