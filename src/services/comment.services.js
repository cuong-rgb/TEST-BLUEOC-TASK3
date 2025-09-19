import axios from "axios";

const commentServices = {
  GetAllCommentsOfPost: async (idPost) => {
    const res = await axios.get(
      `https://jsonplaceholder.typicode.com/posts/${idPost}/comments`
    );
    return res.data;
  },
};

export default commentServices;
