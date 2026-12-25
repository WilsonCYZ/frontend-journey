import { createBrowserRouter } from "react-router-dom";
import App from './App';
import PostListPage from './pages/PostListPage';
import PostDetailPage from './pages/PostDetailPage';
import PostDetailError from './pages/PostDetailError';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';
import { fetchPosts, fetchPost } from './api';

export const router = createBrowserRouter(
    [
        {
            path: `/`,
            element: <App />,   // 布局壳
            children: [         // 子路由
                {
                    // 表示父路径 / 的默认子路由；
                    index: true,
                    element: <PostListPage />,
                    // loader需要根据调用的请求函数，定入参的解构对象
                    loader: () => fetchPosts(),
                },
                {
                    path: 'posts/:id',
                    element: <PostDetailPage />,
                    // 非空断言写法
                    // loader: ({params}) => fetchPost(params.id!),
                    // 判空，避免运行时异常
                    loader: ({ params }) => {
                        if (!params.id) {
                            throw new Response('Not Found', { status: 404 });
                        }
                        return fetchPost(params.id);
                    },
                    errorElement: <PostDetailError />
                },
                {
                    path: 'about',
                    element: <AboutPage />
                },
                {
                    path: '*',
                    element: <NotFoundPage />
                }
            ]
        }
    ]
);