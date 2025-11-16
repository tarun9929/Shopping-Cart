import { configureStore } from "@reduxjs/toolkit";
import type { ReactNode } from "react";
import { Provider } from "react-redux";
import CartSliceReducer from "@/Slices/CartSlice";

const store = configureStore({
  reducer: {
    CartSliceReducer,
  },
});

export default function StoreProvider({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  return <Provider store={store}>{children}</Provider>;
}

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
