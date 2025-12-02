import { ADD_SANDWICH } from "./sandwichTypes";
import { REMOVE_SANDWICH } from "./sandwichTypes";

export const addSandwich = () => {
    return {
        type: ADD_SANDWICH,
    };
};

export const removeSandwich = () => {
    return {
        type: REMOVE_SANDWICH,
    };
};
