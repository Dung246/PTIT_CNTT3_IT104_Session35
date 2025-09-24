import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { toggleSidebar } from '../features/sidebar/sidebarSlice';
import {
  DashboardOutlined,
  UserOutlined,
  DollarOutlined,
  BarChartOutlined,
  FileTextOutlined,
  LeftOutlined,
  RightOutlined,
} from '@ant-design/icons';
import '../styles/Sidebar.css';

const menuItems = [
  { icon: <DashboardOutlined />, label: 'Bảng điều khiển' },
  { icon: <UserOutlined />, label: 'Tài khoản' },
  { icon: <DollarOutlined />, label: 'Tài sản' },
  { icon: <BarChartOutlined />, label: 'Thống kê' },
  { icon: <FileTextOutlined />, label: 'Tài liệu' },
];

const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const collapsed = useAppSelector((state) => state.sidebar.collapsed);

  return (
    <div className={`sidebar ${collapsed ? 'collapsed' : 'full'}`}>
      {menuItems.map((item, idx) => (
        <div key={idx} className="menu-item">
          {item.icon}
          {!collapsed && <span>{item.label}</span>}
        </div>
      ))}

      <button className="toggle-btn" onClick={() => dispatch(toggleSidebar())}>
        {collapsed ? <RightOutlined /> : <LeftOutlined />}
        {!collapsed && <span style={{ marginLeft: 10 }}>Thu gọn</span>}
      </button>
    </div>
  );
};

export default Sidebar;