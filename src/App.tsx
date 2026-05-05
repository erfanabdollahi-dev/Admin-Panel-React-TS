import { Button } from "./components/shadcn/button";
import { ChartAreaDefault } from "./components/shadcn/chart-area-default";
import { ChartStepLine } from "./components/shadcn/LineChart";

function App() {
    return (
        <div className="main-con flex h-screen justify-center items-center">
            <h1 className="text-5xl ">hello there</h1>
            <Button title="fasd">ldsafjasdlj</Button>
            <div className="h-100 w-200">
                <ChartAreaDefault />
                <ChartStepLine />
            </div>
        </div>
    );
}

export default App;
