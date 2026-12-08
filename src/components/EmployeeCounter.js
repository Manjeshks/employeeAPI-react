
import { useReducer } from "react";

// Initial state
const initialState = {
    count: 0
};

// Reducer function
function reducer(state, action) {

    switch (action.type) {

        case "ADD":
            return { count: state.count + 1 };

        case "REMOVE":
            return { count: state.count - 1 };

        default:
            return state;
    }
}

function EmployeeCounter() {

    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div className="p-5">

            <h2 className="text-xl font-bold">
                Employee Count: {state.count}
            </h2>

            <button
                onClick={() => dispatch({ type: "ADD" })}
                className="bg-green-600 text-white px-4 py-2 mr-2"
            >
                Add
            </button>

            <button
                onClick={() => dispatch({ type: "REMOVE" })}
                disabled={state.count === 0}
                className="bg-red-600 text-white px-4 py-2 disabled:opacity-50"
            >
                Remove
            </button>

        </div>
    );
}

export default EmployeeCounter;
