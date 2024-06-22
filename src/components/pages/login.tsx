"use client";

import { Button, Col, Row, message } from "antd";
import loginImage from "../../assets/login-image.png";
import Image from "next/image";
import Form from "@/components/Forms/Form";
import FormInput from "@/components/Forms/FormInput";
import { SubmitHandler } from "react-hook-form";
import { useUserLoginMutation } from "@/redux/api/authApi";
import { loggedInUserInfo, storeUserInfo } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { Metadata } from "next";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "@/schemas/loginSchema";
import Link from "next/link";

type IFormValues = {
  id: string;
  password: string;
};
const Login = () => {
  const [userLogin] = useUserLoginMutation();
  const router = useRouter();
  const onSubmit: SubmitHandler<IFormValues> = async (data) => {
    try {
      const res = await userLogin({ ...data }).unwrap();
      console.log(res);
      if (res?.accessToken) {
        router.push("/profile");
        message.success("User logged in successfully!");
      }
      storeUserInfo({ accessToken: res?.accessToken });
    } catch (error) {}
  };
  return (
    <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
      <Col sm={12} md={16} lg={8}>
        <Image src={loginImage} width={700} alt="login-image" />
      </Col>
      <Col sm={12} md={12} lg={8}>
        <h1 style={{ margin: "15px 0px" }}>First login your account</h1>
        <Form submitHandler={onSubmit} resolver={yupResolver(loginSchema)}>
          <div>
            <FormInput
              name="id"
              type="text"
              size="large"
              label="User ID"
              required
            />
          </div>
          <div style={{ margin: "15px 0px" }}>
            <FormInput
              name="password"
              type="password"
              size="large"
              label="User Password"
              required
            />
          </div>
          <Link href="/forgot-password">
            <p style={{ textAlign: "right" }}>Forgot password</p>
          </Link>
          <Button type="primary" htmlType="submit">
            Login
          </Button>
        </Form>
      </Col>
    </Row>
  );
};

export default Login;
