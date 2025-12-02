import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addSandwich, removeSandwich } from "../redux";

function HooksSandwichContainer() {
    const numOfSandwich = useSelector((state) => state.sandwich.numOfSandwich);
    const dispatch = useDispatch();
    return (
        <div>
            <button
                onClick={() => dispatch(removeSandwich())}
                style={{ display: "inline-block" }}
            >
                Buy Cake
            </button>
            <h2 style={{ display: "inline-block" }}>
                Num of cakes - {numOfSandwich}
            </h2>
            <button
                onClick={() => dispatch(addSandwich())}
                style={{ display: "inline-block" }}
            >
                Buy Cake
            </button>
        </div>
    );
}

export default HooksSandwichContainer;
