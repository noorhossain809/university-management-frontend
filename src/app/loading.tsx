import { Row } from "antd";
import { HashLoader } from "react-spinners";

const Loading = () => {
  return (
    <Row justify="center" align="middle" style={{ minHeight: "100vh" }}>
      <HashLoader color="#36d7b7" />
    </Row>
  );
};

export default Loading;
