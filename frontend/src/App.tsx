import Home from "./components/Home"
import LogIn from "./components/LogIn";
import SignIn from "./components/SignIn";
import MyPage from "./components/MyPage";
import AllReservations from "./components/AllReservations";
import FilterReservations from "./components/FilterReservations";
import DeleteReservation from "./components/DeleteReservation";
import UpdateReservation from "./components/UpdateReservation";
import CreateReservation from "./components/CreateReservation";
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App (){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                   element={<Home               />} />
        <Route path="/LogIn"              element={<LogIn              />} />
        <Route path="/SignIn"             element={<SignIn             />} />
        <Route path="/MyPage"             element={<MyPage             />} />
        <Route path="/AllReservations"    element={<AllReservations    />} />
        <Route path="/FilterReservations" element={<FilterReservations />} />
        <Route path="/CreateReservation"  element={<CreateReservation  />} />
        <Route path="/DeleteReservation"  element={<DeleteReservation  />} />
        <Route path="/UpdateReservation"  element={<UpdateReservation  />} />
      </Routes>
    </BrowserRouter>
  );}

export default App;