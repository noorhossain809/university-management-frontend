import UMBreadCrumb from "@/components/ui/UMBreadCrumb";
import React from "react";

type IProps = {
  params: any;
};

const AdminEditPage = ({ params }: IProps) => {
  const { id } = params;

  return (
    <div>
      <UMBreadCrumb
        items={[
          {
            label: "super_admin",
            link: "/super_admin",
          },
          {
            label: "admin",
            link: "/super_admin/admin",
          },
          {
            label: "edit",
            link: "",
          },
        ]}
      />
      <h1>Admin Edit PAge: {id}</h1>
    </div>
  );
};

export default AdminEditPage;
