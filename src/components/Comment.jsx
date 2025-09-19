import React from "react";
import { Avatar } from "antd";
import { UserOutlined } from "@ant-design/icons";
const Comment = ({ item }) => {
  return (
    <div className="flexitem gap-2">
      <Avatar icon={<UserOutlined />} />
      <div className="">
        <p className="text-[0.8em] text-[#7c899a]">
          <strong>Name: </strong>
          {item.name}
        </p>
        <p className="text-[0.8em] text-[#7c899a]">
          <strong>Email: </strong> {item.email}
        </p>
        <div className="text-[0.8em] bg-[#fff] p-2 rounded">{item.body}</div>
      </div>
    </div>
  );
};

export default Comment;
