import { Provider } from "react-redux";
import store from "./redux/store";
import "./App.css";
import CakeContainer from "./components/CakeContainer";
import HooksCakeContainer from "./components/HooksCakeContainer";
import IceCreamContainer from "./components/IceCreamContainer";
import HooksIceCreamContainer from "./components/HooksIceCreamContainer";
import SandwichContainer from "./components/SandwichContainer";
import HooksSandwichContainer from "./components/HooksSandwichContainer";

function App() {
    return (
        <Provider store={store}>
            <div className="App">
                <CakeContainer />
                <HooksCakeContainer />
                <IceCreamContainer />
                <HooksIceCreamContainer />
                <SandwichContainer />
                <HooksSandwichContainer />
            </div>
        </Provider>
    );
}

export default App;
