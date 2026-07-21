import React, { useState, useEffect } from 'react';
import { useNavigate , Outlet, useMatches } from 'react-router-dom'
import { TabBar, TabBarItem, Navbar } from 'tdesign-mobile-react';
import { HomeIcon, AppIcon, ChatIcon, UserIcon } from 'tdesign-icons-react';
import type { UIMatch } from 'react-router-dom'
interface RouteHandle {
  title?: string
  auth?: boolean
}
export default function App() {
  const list = [
    { value: 'label_1', label: '首页', icon: <HomeIcon />, path: "/" },
    { value: 'label_4', label: '我的', icon: <UserIcon />, path: "/user" },
  ];
  const [value, setValue] = useState('label_1');
  const [useStartup, setUseStartup] = useState('true');
  const navigate = useNavigate()
  const change = (changeValue: string | number) => {
    setValue(changeValue as string);
    console.log('TabBar 值改变为：', changeValue);
    let path = list.find(item => item.value === changeValue)?.path
    if (path) {
      navigate(path)
    }

  };
  const matches = useMatches()
  const current = matches.at(-1) as UIMatch<unknown, RouteHandle> | undefined
  return (
    <>
      
      <Navbar placeholder={true}>{current?.handle?.title}</Navbar>
      <Outlet />
      <TabBar value={value} onChange={change} theme="tag" >
        {list.map((item, i) => (
          <TabBarItem key={item.value || i} icon={item.icon} value={item.value}>
            {item.label}
          </TabBarItem>
        ))}
      </TabBar>
    </>
  )
}