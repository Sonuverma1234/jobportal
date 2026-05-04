import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Row, Col, Container, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./Header";
import classes from "./Register.module.css";

import {
  NumberInput,
  SelectInput,
  TextInput,
} from "../../components/dashboard/ManageUsers/AddUsersFormik/fields/FieldInputs";
import SpinnerComponent from "../../components/UI/SpinnerComponent";

import Config from "../../config/Config.json";

const Register = (props) => {
  const [showSpinner, setShowSpinner] = useState(false);
  const navigate = useNavigate();

  let initialValues = {
    name: "",
    email: "",
    password: "",
    mobile: "",
    age: "",
    gender: "",
    qualification: "",
    experience: "",
    role: "User",
  };

  const formSubmitHandler = (values) => {
    setShowSpinner(true);

    axios
      .post(`${Config.SERVER_URL}auth/register`, values)   // ✅ FIXED
      .then((res) => {
        setShowSpinner(false);

        toast.success(res.data.message);

        navigate("/login", { replace: true });
      })
      .catch((err) => {
        setShowSpinner(false);

        toast.error("Oops something went wrong");

        console.log(err);
      });
  };

  return (
    <React.Fragment>
      <Header />

      <Container>
        <h1 className="p-3 text-center rounded" style={{ color: "#2c49ed" }}>
          Register
        </h1>

        {showSpinner && <SpinnerComponent />}

        <Row className="mb-5">
          <Col
            lg={7}
            md={6}
            sm={12}
            className={`${classes.formContainer} p-5 m-auto shadow-sm rounded-lg`}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                formSubmitHandler(initialValues);
              }}
            >
              <TextInput name="name" label="Name" />
              <TextInput name="email" label="Email" />
              <TextInput name="password" label="Password" />
              <TextInput name="mobile" label="Mobile No" />
              <NumberInput name="age" label="Age" />

              <Button type="submit" variant="success">
                Register
              </Button>

              <Link to="/Login">
                <Button variant="primary" className="ms-3">
                  Back to Login
                </Button>
              </Link>
            </form>
          </Col>
        </Row>
      </Container>
    </React.Fragment>
  );
};

export default Register;