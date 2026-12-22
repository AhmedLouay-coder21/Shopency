import { Outlet } from "react-router";
import styled from "styled-components";
import NavBar from "./components/NavBar";

const AppLayout = styled.div`
  --navbar-height: 80px;

  @media (max-width: 768px) {
    --navbar-height: 64px;
  }
`;

function App() {
  return (
    <AppLayout>
      <NavBar />
      <Outlet />
    </AppLayout>
  );
}

export default App;
