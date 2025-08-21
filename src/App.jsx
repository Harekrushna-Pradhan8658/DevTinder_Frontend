import { BrowserRouter, Route, Routes } from "react-router-dom";
import Profile from "./compoonents/Profile";
import LogIn from "./compoonents/LogIn";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Body from "./compoonents/Body";
import Feed from "./compoonents/Feed";
import Connections from "./compoonents/Connections";
import Request from "./compoonents/Request";

function App() {
  return (
    <div>
      <Provider store={appStore}>
        <BrowserRouter basename="/">
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/login" element={<LogIn />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/feed" element={<Feed />} />
              <Route path="/connections" element={<Connections />} />
              <Route path="/request" element={<Request />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
