// Sử dụng recoil thay cho redux để quản lý global state

import { atom } from "recoil";
export const postsStateAtom = atom({
  key: "postsState",
  default: [],
});
