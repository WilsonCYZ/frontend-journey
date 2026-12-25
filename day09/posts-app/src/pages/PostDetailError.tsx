import { useRouteError } from 'react-router-dom';

export default function PostDetailError() {
  const error = useRouteError() as Error;
  return (
    <div>
      <h2>加载文章失败</h2>
      <p>{error?.message}</p>
    </div>
  );
}