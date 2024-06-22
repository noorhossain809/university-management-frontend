import {
  Avatar,
  Button,
  Dropdown,
  Layout,
  MenuProps,
  Row,
  Space,
  Tooltip,
  theme,
} from "antd";
const { Header } = Layout;
import { UserOutlined } from "@ant-design/icons";
import { getUserInfo, removeUserInfo } from "@/services/auth.service";
import { authKey } from "@/constants/storageKey";
import { useRouter } from "next/navigation";
import { useUserInfoQuery } from "@/redux/api/authApi";

const HeaderPage = () => {
  const router = useRouter();
  const logout = () => {
    removeUserInfo(authKey);
    router.push("/login");
  };
  const items: MenuProps["items"] = [
    {
      label: (
        <Button onClick={logout} type="text" danger>
          Logout
        </Button>
      ),
      key: "0",
    },
  ];

  const { role, userId } = getUserInfo() as any;

  const { data } = useUserInfoQuery(userId);

  let profileImage;
  if (role === "admin") {
    profileImage = data?.admin?.profileImage;
  } else if (role === "student") {
    profileImage = data?.student?.profileImage;
  } else if (role === "faculty") {
    profileImage = data?.faculty?.profileImage;
  }

  let title;
  if (role === "admin") {
    title =
      data?.admin?.name?.firstName +
      " " +
      data?.admin?.name?.middleName +
      " " +
      data?.admin?.name?.lastName;
  } else if (role === "faculty") {
    title =
      data?.faculty?.name?.firstName +
      " " +
      data?.faculty?.name?.middleName +
      " " +
      data?.faculty?.name?.lastName;
  } else if (role === "student") {
    title =
      data?.student?.name?.firstName +
      " " +
      data?.student?.name?.middleName +
      " " +
      data?.student?.name?.lastName;
  }

  return (
    <Header style={{ background: "#F5F5F5" }}>
      <Row justify="end" align="middle" style={{ height: "100%" }}>
        <p style={{ margin: "0px 5px" }}>{role}</p>

        <Dropdown menu={{ items }} trigger={["click"]}>
          <a onClick={(e) => e.preventDefault()}>
            <Space direction="vertical" size={16}>
              <Space wrap size={16}>
                <Tooltip title={title} placement="bottom">
                  <Avatar
                    size="large"
                    src={profileImage}
                    icon={<UserOutlined />}
                  />
                </Tooltip>
              </Space>
            </Space>
          </a>
        </Dropdown>
      </Row>
    </Header>
  );
};

export default HeaderPage;
