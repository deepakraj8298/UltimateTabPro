import { useCallback } from "react";
import { MendixAction } from "../types";

/**
 * Hook for executing Mendix ActionValue actions safely.
 * Wraps execute() in a Promise for async/await usage.
 */
export function useActions(): { executeAction: (action: MendixAction) => Promise<void> } {
    const executeAction = useCallback((action: MendixAction): Promise<void> => {
        return new Promise((resolve, reject) => {
            if (!action?.execute) {
                resolve();
                return;
            }

            try {
                action.execute();
                resolve();
            } catch (error) {
                reject(error);
            }
        });
    }, []);

    return { executeAction };
}
