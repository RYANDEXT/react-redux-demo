import React from "react";
import { connect } from "react-redux";
import { addSandwich, removeSandwich } from "../redux";

function CakeContainer({ numOfSandwich, addSandwich, removeSandwich }) {
    return (
        <div>
            <button
                onClick={removeSandwich}
                style={{ display: "inline-block" }}
            >
                remove
            </button>
            <h2 style={{ display: "inline-block" }}>
                Number of cakes - {numOfSandwich}
            </h2>
            <button onClick={addSandwich} style={{ display: "inline-block" }}>
                add
            </button>
        </div>
    );
}

const mapStateToProps = (state) => {
    return {
        numOfSandwich: state.sandwich.numOfSandwich,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        addSandwich: () => dispatch(addSandwich()),
        removeSandwich: () => dispatch(removeSandwich()),
    };
};
export default connect(mapStateToProps, mapDispatchToProps)(CakeContainer);
