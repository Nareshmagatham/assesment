import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner } from "react-bootstrap";
import UserCard from "./UserCard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  return (
    <Container className="py-5 d-flex flex-column align-items-center">
      <h1 className="text-center mb-5 app-title">User Profiles</h1>

      {loading ? (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "50vh" }}
        >
          <Spinner animation="border" role="status" />
        </div>
      ) : (
        <Row className="justify-content-center w-100">
          <Col xs={12} className="d-flex flex-column align-items-center">
            {users.map((user) => (
              <div key={user.id} className="w-100" style={{ maxWidth: "800px" }}>
                <UserCard user={user} />
              </div>
            ))}
          </Col>
        </Row>
      )}
    </Container>
  );
}

export default App;