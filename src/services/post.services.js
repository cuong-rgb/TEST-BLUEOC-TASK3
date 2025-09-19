import axios from "axios";

const postServices = {
  GetPosts: async (pageIndex, pageSize) => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    const allPosts = res.data;
    const start = (pageIndex - 1) * pageSize;
    const end = start + pageSize;
    const pagedPosts = allPosts.slice(start, end);
    return {
      data: pagedPosts,
      total: allPosts.length,
    };
  },
  GetPostDetail: async (id) => {
    const res = await axios.get(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    );
    return res.data;
  },
  SearchPosts: async (keyWord) => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
    const allPosts = res.data;
    return allPosts.filter((post) =>
      post.title.toLowerCase().includes(keyWord.toLowerCase())
    );
  },
};

export default postServices;
