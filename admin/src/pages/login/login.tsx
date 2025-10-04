import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, Input } from "antd";
import { errorToast, successToast } from "../../helper/toastHelper";
function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(values) {
    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_BASE_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (response.ok) {
        successToast("Login Successful");
        setLoading(false);
      }
      if (result.email) {
        localStorage.setItem("token", result.token);
        setLoading(false);
        navigate("/dashboard");
      } else {
        errorToast(result.message);
        setLoading(false);
      }
    } catch (error) {
      errorToast("Login Failed");
      setLoading(false);
      throw error;
    }
  }
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-80 shadow-2xl p-12 rounded-2xl mx-6">
        <h1 className="mb-4 text-3xl">Login</h1>
        <Form onFinish={(values) => handleSubmit(values)}>
          <Form.Item
            name="email"
            rules={[
              {
                required: true,
                message: "Please select valid email!",
              },
              {
                type: "email",
                message: "The input is not valid E-mail!",
              },
            ]}
          >
            <Input placeholder="Admin Mail Id" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please fill password" }]}
          >
            <Input placeholder="Password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            Login
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default Login;
