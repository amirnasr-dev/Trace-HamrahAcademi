import { postsA } from "../content/a/posts";
import { postsB } from "../content/b/posts";
import type { Post } from "./model";

export const posts: Post[] = [...postsA, ...postsB];
