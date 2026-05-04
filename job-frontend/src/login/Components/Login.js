import React, { useState, useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { Form, Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Header from "./Header";
import classes from "./Register.module.css";
import Config from "../../config/Config.json";

const Login = () => {
  const [inputs, setInputs] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [backendErrors, setBackendErrors] = useState({
    show: false,
    message: "",
  });

  const dispatch = useDispatch();

  useEffect(() => {
    document.title = Config.TITLE.LOGIN;
  }, []);

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setBackendErrors({ show: false, message: "" });

    axios
      .post(`${Config.SERVER_URL}auth/login`, inputs)   // ✅ FIXED
      .then((res) => {
        const token = res.data.token;
        dispatch({
          type: "SETAUTHTOKEN",
          data: token,
        });
      })
      .catch((err) => {
        const statusCode = err?.response?.status;

        // ❌ FIXED BUG HERE
        if (statusCode === 401 || statusCode === 422) {
          setBackendErrors({
            show: true,
            message: "Incorrect Email or Password",
          });
        } else {
          setBackendErrors({
            show: true,
            message: "Some error on server",
          });
        }
      });
  };

  return (
    <React.Fragment>
      <Header />
      <Container className="mb-5 ">
        <h1 className="p-3 text-center rounded" style={{ color: "#2c49ed" }}>
          Login to your Job Portal
        </h1>

        <Row className="mb-5">
          <Col
            lg={5}
            md={6}
            sm={12}
            className={`${classes.formContainer} p-5 m-auto shadow-sm rounded-lg`}
          >
            {backendErrors.show && (
              <div className="login-error">{backendErrors.message}</div>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Email *</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={inputs.email}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password *</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={inputs.password}
                  onChange={handleChange}
                />
              </Form.Group>

              <div className="d-grid gap-2">
                <Button type="submit" variant="primary" size="lg">
                  Log-In
                </Button>
              </div>

              <div className="mt-3">
                <Link to="/Reset">Forgot Password?</Link>
              </div>

              <div className="mt-3">
                Don't have account? <Link to="/Register">Sign-up</Link>
              </div>
            </Form>
          </Col>
        </Row>
      </Container>
    </React.Fragment>
  );
};

export default Login;