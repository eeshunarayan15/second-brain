import { Toaster } from "react-hot-toast";
import Routing from "./Routing/Routing"


const App = () => {
  return (
    <div>
      <Routing />
      <Toaster/>
    </div>
  );
}

export default App