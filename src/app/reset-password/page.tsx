"use client";

import Form from "@/components/Forms/Form";
import React from "react";
import FormInput from "@/components/Forms/FormInput";
import { Button, message } from "antd";
import { useResetPasswordMutation } from "@/redux/api/authApi";
import { useRouter } from "next/navigation";

type FormData = {
  id: string;
  token: string;
  newPassword: string;
};

const ResetPassword = ({ searchParams }: any) => {
  const { id, token } = searchParams;
  const [resetPassword] = useResetPasswordMutation();
  const router = useRouter();

  if (!id && !token) return null;

  const defaultValues: FormData = {
    id: id as string,
    token: token as string,
    newPassword: "",
  };
  const onSubmit = async (values: FormData) => {
    console.log(values);
    try {
      const res = await resetPassword({
        resetPasswordData: values,
        token,
      }).unwrap();
      console.log("res", res);
      message.success("Account recovered successfully");
      router.push("/login");
    } catch (err: any) {
      message.error(err?.data?.message || "Failed to reset password");
    }
  };
  return (
    <div
      style={{ margin: "100px 0px", display: "flex", justifyContent: "center" }}
    >
      <Form submitHandler={onSubmit} defaultValues={defaultValues}>
        <h1 style={{ margin: "15px 0px" }}>Forgot Password</h1>
        <div>
          <FormInput
            type="text"
            name="id"
            size="large"
            label="User ID"
            value={defaultValues.id}
          />
        </div>
        <div style={{ margin: "5px 0" }}>
          <FormInput type="password" name="newPassword" label="New password" />
        </div>
        <Button type="primary" htmlType="submit" style={{ marginTop: "5px" }}>
          Submit
        </Button>
      </Form>
    </div>
  );
};

export default ResetPassword;
