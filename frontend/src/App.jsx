import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Body from "./components/Body";
import Feed from "./components/Feed";
import Login from "./components/Login";
import VendorRegister from "./components/VendorRegister";
import VendorDashboard from "./components/VendorDashboard";
import DashboardHome from "./components/DashboardHome";
import AddListing from "./components/AddListing";
import MyListings from "./components/MyListings";

function App() {
  return (
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <Routes>
          {/* Customer / public routes */}
          <Route path="/" element={<Body />}>
            <Route index element={<Feed />} />
          </Route>

          {/* Auth routes */}
          <Route path="login" element={<Login />} />
          <Route path="registration/vendor" element={<VendorRegister />} />

          {/* Vendor dashboard — completely separate layout */}
          <Route path="vendor/dashboard" element={<VendorDashboard />}>
            <Route index element={<DashboardHome />} />
            <Route path="add-listing" element={<AddListing />} />
            <Route path="my-listings" element={<MyListings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
