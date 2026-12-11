import { useAccountContext } from "./AccountContext";

export function useRole() {
    const { currentUser } = useAccountContext();
    const role = currentUser?.role;

    return {
        isFaculty: role === "FACULTY" || role === "ADMIN",
        isStudent: !!role && role !== "FACULTY" && role !== "ADMIN",
    };
}