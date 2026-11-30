// src/hooks/useOnlineStatus.js
import { useEffect, useRef } from "react";
import { toaster } from "../services/toaster";

export function useOnlineStatus() {
	const offlineToastId = useRef(null);

	useEffect(() => {
		const showOfflineToast = () => {
			if (offlineToastId.current) return;

			offlineToastId.current = toaster.error("You're offline", {
				description: "Some features won't work until your connection returns.",
				timeout: 0,
				action: {
					label: "Retry",
					onPress: () => window.location.reload(),
				},
			});
		};

		const handleOffline = () => showOfflineToast();

		const handleOnline = () => {
			if (offlineToastId.current) {
				toaster.close(offlineToastId.current);
				offlineToastId.current = null;
			}
			toaster.success("Back online", {
				description: "Your connection has been restored.",
			});
		};

		// Browsers don't fire "offline" on page load, so check the initial state.
		if (!navigator.onLine) showOfflineToast();

		window.addEventListener("offline", handleOffline);
		window.addEventListener("online", handleOnline);

		return () => {
			window.removeEventListener("offline", handleOffline);
			window.removeEventListener("online", handleOnline);
		};
	}, []);
}
