import { ADD_SANDWICH } from "./sandwichTypes";
import { REMOVE_SANDWICH } from "./sandwichTypes";

const initialState = {
    numOfSandwich: 30,
};

const sandwichReducer = (state = initialState, action) => {
    switch (action.type) {
        case ADD_SANDWICH:
            return {
                ...state,
                numOfSandwich: state.numOfSandwich + 1,
            };
        case REMOVE_SANDWICH:
            return {
                ...state,
                numOfSandwich: state.numOfSandwich - 1,
            };
        default:
            return state;
    }
};

export default sandwichReducer;
