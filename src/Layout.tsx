import { useNavigate, useLocation, Outlet, useMatches } from 'react-router-dom'
import { TabBar, TabBarItem } from 'tdesign-mobile-react';
import { Suspense } from 'react';
import { HomeIcon, CartIcon, AppIcon, UserIcon, } from 'tdesign-icons-react';
import type { UIMatch } from 'react-router-dom'

interface RouteHandle {
  title?: string
  auth?: boolean
  tabbar?: boolean
}
export default function App() {
  const list = [
    { value: 'home', label: '首页', icon: <HomeIcon />, path: "/" },
    { value: 'category', label: '分类', icon: <AppIcon />, path: "/category" },
    { value: 'cart', label: '购物车', icon: <CartIcon />, path: "/cart" },
    { value: 'user', label: '我的', icon: <UserIcon />, path: "/user" },
  ];
  const navigate = useNavigate()
  const location = useLocation();

  const currentTab = list.find(
    item => item.path === location.pathname
  )?.value ?? 'home';
  const change = (changeValue: string | number) => {
    const value = changeValue as string;
    const target = list.find(item => item.value === value);
    if (target) {
      navigate(target.path);
    }
  };
  const matches = useMatches()
  const current = matches.at(-1) as UIMatch<unknown, RouteHandle> | undefined
  return (
    <>
      <Suspense>
        <Outlet />
      </Suspense>
      {current?.handle?.tabbar &&
        <TabBar value={currentTab} onChange={change} split={false} placeholder>
          {list.map((item, i) => (
            <TabBarItem key={item.value || i} icon={item.icon} value={item.value}>
              {item.label}
            </TabBarItem>
          ))}
        </TabBar>
      }

    </>
  )
}