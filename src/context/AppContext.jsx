import { createContext, useReducer, useEffect } from "react";

const initialState = {
    projects: [
        { id: 1, name: "Website", description: "Build UI", status: "active" }
    ],
    tasks: [],
};

export const AppContext = createContext();

function reducer(state, action) {
    switch (action.type) {
        case "ADD_TASK":
            return { ...state, tasks: [...state.tasks, action.payload] };

        case "DELETE_TASK":
            return {
                ...state,
                tasks: state.tasks.filter(t => t.id !== action.payload)
            };

        case "TOGGLE_TASK":
            return {
                ...state,
                tasks: state.tasks.map(t =>
                    t.id === action.payload
                        ? { ...t, status: t.status === "completed" ? "pending" : "completed" }
                        : t
                )
            };

        default:
            return state;
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(
        reducer,
        JSON.parse(localStorage.getItem("app")) || initialState
    );

    useEffect(() => {
        localStorage.setItem("app", JSON.stringify(state));
    }, [state]);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
}