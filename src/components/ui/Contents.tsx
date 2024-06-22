"use client";

import type { MenuProps } from "antd";
import { Layout, theme } from "antd";
import HeaderPage from "./Header";

const { Content } = Layout;

type MenuItem = Required<MenuProps>["items"][number];

const Contents = ({ children }: { children: React.ReactNode }) => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  return (
    <Content style={{ minHeight: "100vh", background: "#fff" }}>
      <HeaderPage />
      <div style={{ padding: 24, background: colorBgContainer }}>
        {children}
      </div>
    </Content>
  );
};

export default Contents;
