// 路由配置文件
export interface RouteConfig {
  path: string;
  basename: string;
}

// 定义路由映射配置
export const ROUTE_CONFIG: RouteConfig[] = [
  { path: '/page1', basename: '/page1' },
  { path: '/page2', basename: '/page2' },
];

// 根据路径获取对应的basename
export function getBasenameByPath(pathname: string): string {
  const route = ROUTE_CONFIG.find(route => pathname.includes(route.path));
  return route ? route.basename : '/';
}