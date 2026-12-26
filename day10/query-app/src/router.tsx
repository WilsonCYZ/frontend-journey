import { createBrowserRouter } from "react-router-dom";
import App from './App';
import PostListPage from './pages/PostListPage';
import PostDetailPage from './pages/PostDetailPage';
import PostDetailError from './pages/PostDetailError';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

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
                },
                {
                    path: 'posts/:id',
                    element: <PostDetailPage />,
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