import { useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "../../images/logo/logo.png";
import { Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
// import { useMetaMask } from "../../hooks/useMetaMask";
import { useFakeWallet } from "../../hooks/useFakeWallet";

function NavBar() {
  // const { account, connectWallet } = useMetaMask();
  const { account, balance, connect, disconnect, pretendSign, adjustBalance } = useFakeWallet();

  const [messageLog, setMessageLog] = useState([]);

  const handleConnect = () => {
    if (account) {
      disconnect();
      setMessageLog((m) => [...m, "Disconnected"]);
    } else {
      const addr = connect({ initialBalance: 55 });
      setMessageLog((m) => [...m, `Connected ${addr}`]);
    }
  };

  return (
    <Navbar expand="lg" className="py-3">
      <Container>
        <Navbar.Brand href="#" className="me-lg-5">
          <img className="logo" src={logo} alt="logo" />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link href="#action1">Marketplace</Nav.Link>
            <Nav.Link href="#action2" className="px-lg-3">
              About Us
            </Nav.Link>
            <Nav.Link href="#action3">Developers</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        <div className="d-flex align-items-center order gap-4">
          <span className="line d-lg-inline-block d-none"></span>
          <i className="fa-regular fa-heart"></i>
          {account ? (
            <div className="connected-card">
              {account.slice(0, 16)}....
              {account.slice(account.length - 4, account.length)}
            </div>
          ) : (
            <Button
              variant="primary"
              className="btn-primary d-none d-lg-inline-block"
              // onClick={connectWallet}
              onClick={handleConnect}
            >
              Connect Wallet
            </Button>
          )}
        </div>
      </Container>
    </Navbar>
  );
}

export default NavBar;
