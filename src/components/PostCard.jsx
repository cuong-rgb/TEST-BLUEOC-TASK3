import { Avatar } from "antd";
import React from "react";
import { UserOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import Comment from "./Comment";

const PostCard = ({ item, isHover = true, comments = null }) => {
  return (
    <div
      className={`post-card flexcol ${
        comments ? "w-[80%] " : "w-[23%] h-[300px]"
      }  bg-[#f2f3f5] rounded-md shadow-md border p-3${
        isHover
          ? " group hover:bg-opacity-0 duration-300 transition-all cursor-pointer"
          : ""
      }  `}
    >
      <div className="username flexitem gap-2">
        <Avatar icon={<UserOutlined />} />
        <div className="">
          <p className="text-[0.938em]"> user {item?.userId}</p>
          <p className="text-[0.8em]"> public</p>
        </div>
      </div>
      <Link
        to={`/postDetail/${item?.id}`}
        className={`text-[0.938em] text-[#7c899a]  group-hover:text-blue-500 duration-300 transition-all ${
          comments?.length ? "pointer-events-none" : ""
        }`}
      >
        {" "}
        <strong>Title:</strong> {item?.title}
      </Link>
      <p className="text-[0.938em] text-[#7c899a]">
        <strong>Content:</strong> {item?.body}
      </p>
      {comments && (
        <>
          <div className="w-[100% bg-[#7c899a] h-[2px]"></div>
          <p>Comments: </p>

          <div className="flexcol max-h-[350px] overflow-y-auto">
            {comments.length > 0 &&
              comments.map((comment) => <Comment item={comment} />)}
          </div>
        </>
      )}
    </div>
  );
};

export default PostCard;
