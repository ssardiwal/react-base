// src/lib/toaster.jsx
import { toast } from "@heroui/react";
import { CircleCheck, CircleExclamation, CircleInfo } from "@gravity-ui/icons";

// HeroUI v3 has no "info" variant, so info maps to "accent".
const VARIANTS = {
	error: {
		variant: "danger",
		icon: CircleExclamation,
		heading: "Error occurred",
		className: "bg-danger text-danger-foreground",
	},
	warning: {
		variant: "warning",
		icon: CircleExclamation,
		heading: "Please check every field",
		className: "bg-warning text-warning-foreground",
	},
	success: {
		variant: "success",
		icon: CircleCheck,
		heading: "Success",
		className: "bg-success text-success-foreground",
	},
	info: {
		variant: "accent",
		icon: CircleInfo,
		heading: "Information",
		className: "bg-accent text-accent-foreground",
	},
	default: {
		variant: "default",
		icon: CircleInfo,
		heading: "Information",
		className: "bg-default text-default-foreground",
	},
};

function notify(type, heading, options = {}) {
	const { variant, icon: DefaultIcon, className, heading: defaultHeading } = VARIANTS[type];
	const Icon = options?.icon ?? DefaultIcon;

	const id = toast(heading ?? defaultHeading, {
		variant,
		description: options?.description || undefined,
		timeout: options?.timeout ?? 3000,
		indicator: <Icon />,
		actionProps: options?.action
			? {
					children: options?.action?.label,
					onPress: options?.action?.onPress,
					className,
					variant,
				}
			: undefined,
	});

	return id;
}

export const toaster = {
	error: (heading, options) => notify("error", heading, options),
	warning: (heading, options) => notify("warning", heading, options),
	success: (heading, options) => notify("success", heading, options),
	info: (heading, options) => notify("info", heading, options),
	default: (heading, options) => notify("default", heading, options),
	close: (id) => toast.close(id),
};
