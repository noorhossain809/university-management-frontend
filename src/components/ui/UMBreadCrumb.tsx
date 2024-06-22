import Link from "next/link";
import React from "react";
import { HomeOutlined } from "@ant-design/icons";
import { Breadcrumb } from "antd";

type items = {
  label: string;
  link: string;
}[];

const UMBreadCrumb = ({ items }: { items: items }) => {
  const breadCrumbs = [
    {
      title: (
        <Link href={"/"}>
          <HomeOutlined />
        </Link>
      ),
    },
    ...items.map((item) => {
      return {
        title: item.link ? (
          <Link href={item.link}>{item.label}</Link>
        ) : (
          <span>{item.label}</span>
        ),
      };
    }),
  ];
  return <Breadcrumb items={breadCrumbs}></Breadcrumb>;
};

export default UMBreadCrumb;
