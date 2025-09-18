import React from "react";
import { Card, Row, Col } from "react-bootstrap";

function UserCard({ user }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`;

  return (
    <Card className="mb-4 shadow-sm p-3 mx-auto" style={{ maxWidth: "800px" }}>
      <Row className="align-items-center">
        {/* Profile Image */}
        <Col xs={12} md={4} className="d-flex justify-content-center mb-3 mb-md-0">
          <img
            src={avatarUrl}
            alt={user.username}
            className="img-fluid rounded-circle"
            style={{ width: "120px", height: "120px" }}
          />
        </Col>

        {/* User Details */}
        <Col xs={12} md={8} className="text-center text-md-start">
          <h5 className="fw-bold mb-3">{user.name}</h5>
          <p className="mb-1">
            <strong>Email:</strong> {user.email}
          </p>
          <p className="mb-1">
            <strong>Phone:</strong> {user.phone}
          </p>
          <p className="mb-1">
            <strong>Company:</strong> {user.company.name}
          </p>
          <p className="mb-1">
            <strong>Website:</strong> {user.website}
          </p>
          <p className="mb-0">
            <strong>Address:</strong> {user.address.street}, {user.address.suite},{" "}
            {user.address.city}, {user.address.zipcode}
          </p>
        </Col>
      </Row>
    </Card>
  );
}

export default UserCard;