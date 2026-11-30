// src/lib/toaster.js
import { toast } from "@heroui/react";

// HeroUI v3 has no "info" variant, so info maps to "accent".
const VARIANTS = {
	error: { variant: "danger", heading: "Error occured" },
	warning: { variant: "warning", heading: "Please check every field" },
	success: { variant: "success", heading: "Success" },
	info: { variant: "accent", heading: "Information" },
	default: { variant: "default", heading: "Information" },
};

function notify(type, heading, description, buttonText) {
	const { variant, heading: defaultHeading } = VARIANTS[type];

	const id = toast(heading ?? defaultHeading, {
		variant,
		description: description || undefined,
		timeout: 3000,
		actionProps: buttonText
			? {
					children: "Dismiss",
					onPress: () => toast.close(id),
					variant,
				}
			: undefined,
	});

	return id;
}

export const toaster = {
	error: (heading, description, buttonText) => notify("error", heading, description, buttonText),
	warning: (heading, description) => notify("warning", heading, description),
	success: (heading, description) => notify("success", heading, description),
	info: (heading, description) => notify("info", heading, description),
	default: (heading, description) => notify("default", heading, description),
};
