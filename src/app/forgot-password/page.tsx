"use client";

import Form from "@/components/Forms/Form";
import { SubmitHandler } from "react-hook-form";
import React from "react";
import FormInput from "@/components/Forms/FormInput";
import { Button, message } from "antd";
import { useForgotPasswordMutation } from "@/redux/api/authApi";

const ForgotPassword = () => {
  const [forgotPassword] = useForgotPasswordMutation();
  const onSubmit = async (values: { id: string }) => {
    console.log(values);
    try {
      await forgotPassword(values);
      message.success("Reset password link has been sent to your email");
    } catch (error) {}
  };
  return (
    <div
      style={{ margin: "100px 0px", display: "flex", justifyContent: "center" }}
    >
      <Form submitHandler={onSubmit}>
        <h1 style={{ margin: "15px 0px" }}>Forgot Password</h1>
        <div>
          <FormInput
            name="id"
            size="large"
            label="User ID"
            placeholder="Enter your userId"
            required
          />
        </div>
        <Button type="primary" htmlType="submit" style={{ marginTop: "5px" }}>
          Submit
        </Button>
      </Form>
    </div>
  );
};

export default ForgotPassword;
