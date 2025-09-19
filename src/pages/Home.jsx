import React, { useEffect, useMemo, useState } from "react";
import { useRecoilState } from "recoil";
import { postsStateAtom } from "../store/postsState.atom.js";
import { Spin, Input, Dropdown, Empty, Menu, Pagination } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import postServices from "../services/post.services.js";
import PostCard from "../components/PostCard.jsx";
import { debounce } from "lodash";
import "./style.css";
import { Link } from "react-router-dom";

const Home = () => {
  const [posts, setPosts] = useRecoilState(postsStateAtom);
  const [keyword, setKeyword] = useState("");
  const [lstSearchedPost, setLstSearchedPost] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(false);

  // pagination
  const [pageIndex, setPageIndex] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;
  const [loading, setloading] = useState(false);

  useEffect(() => {
    const fetchData = () => {
      setloading(true);

      setTimeout(async () => {
        const result = await postServices.GetPosts(pageIndex, pageSize);
        setPosts(result.data);
        setTotal(result.total);
        setloading(false);
      }, 600);
    };
    fetchData();
  }, [pageIndex]);

  // Search post with debounce
  const SearchPosts = useMemo(
    () =>
      debounce(async (val) => {
        if (!val?.trim()) {
          setLstSearchedPost([]);
          return;
        }
        try {
          let lstPost = await postServices.SearchPosts(val);
          setLstSearchedPost(lstPost);
        } catch (err) {
          console.error(err);
        }
      }, 300),
    []
  );

  const HandleChange = (e) => {
    const val = e.target.value;
    setKeyword(val);
    SearchPosts(val);
  };

  // render itemPost of menu
  const dropdownItems = useMemo(() => {
    return lstSearchedPost.map((item) => ({
      key: item.id,
      label: (
        <Link
          to={`/postDetail/${item.id}`}
          className=" mb-[-8px] pb-[8px]"
          dangerouslySetInnerHTML={{
            __html: `<strong>TITLE: </strong>${item.title.replace(
              new RegExp(`(${keyword})`, "gi"),
              '<span class="text-blue-500 font-bold">$1</span>'
            )}`,
          }}
        ></Link>
      ),
    }));
  }, [lstSearchedPost]);

  return (
    <>
      {loading ? (
        <Spin fullscreen spinning size="large" tip="Đang tải ..." />
      ) : (
        <div className="home-page ">
          <div className="my-container">
            <div className="wrapper flex flex-wrap items-center py-[3em] gap-[2em]">
              <Dropdown
                placement="bottomLeft"
                open={openDropdown}
                overlayClassName="dropdown-searchPost"
                onOpenChange={(open) => setOpenDropdown(open)}
                trigger={["click"]}
                dropdownRender={() =>
                  lstSearchedPost.length > 0 ? (
                    <Menu items={dropdownItems} />
                  ) : (
                    <Empty
                      className="bg-white border rounded-xl p-4"
                      description="Không thấy bài post nào !"
                    />
                  )
                }
              >
                <Input
                  prefix={<SearchOutlined className="mr-1" />}
                  placeholder="Search with keyword in title of posts..."
                  size="large"
                  allowClear
                  onChange={HandleChange}
                  value={keyword}
                  onClick={(e) => {
                    e.stopPropagation(); // chặn trigger dropdown
                    setOpenDropdown(true);
                  }}
                />
              </Dropdown>
              {posts.length > 0 &&
                posts.map((post) => <PostCard item={post} />)}
            </div>
            {/* Phân trang , chỉ hiện thị 10 sản phẩm trên trang*/}
            <Pagination
              align="center"
              className="mb-5"
              current={pageIndex}
              pageSize={pageSize}
              total={total}
              onChange={(page) => setPageIndex(page)}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
