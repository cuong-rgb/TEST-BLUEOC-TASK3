import React, { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { postsStateAtom } from "../store/postsState.atom";
import commentServices from "../services/comment.services.js";
import { Spin } from "antd";
import PostCard from "../components/PostCard.jsx";
import postServices from "../services/post.services.js";
import Comment from "../components/Comment.jsx";

const PostDetail = () => {
  const { id } = useParams();

  const [comments, setComments] = useState([]);
  const [postDetail, setPostDetail] = useState(null);

  const [loading, setloading] = useState(false);

  useEffect(() => {
    const fetchComments = () => {
      setloading(true);

      setTimeout(async () => {
        const comments = await commentServices.GetAllCommentsOfPost(id);
        const postDetail = await postServices.GetPostDetail(id);

        setPostDetail(postDetail);
        setComments(comments);
        setloading(false);
      }, 600);
    };
    fetchComments();
  }, []);

  return (
    <>
      {loading ? (
        <Spin
          fullscreen
          spinning={loading}
          size="large"
          tip="Đang tải ..."
        ></Spin>
      ) : (
        <div className="post-detail">
          <div className="container">
            <div className="wrapper flexcenter h-screen">
              <PostCard item={postDetail} isHover={false} comments={comments} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PostDetail;
