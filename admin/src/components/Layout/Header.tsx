import React from "react";
import { Avatar, Dropdown, Layout, type MenuProps } from "antd";
import { useNavigate } from "react-router-dom";

// import { useAuthStore } from '@/store/authStore'
// import { supabase } from '@/utils/supabase'

const menuItems = [
  {
    key: "logout",
    label: "Logout",
  },
];

function Header() {
  const navigate = useNavigate();

  const handleMenuClick: MenuProps["onClick"] = (info) => {
    localStorage.removeItem("token");
    localStorage.clear();
    navigate("/login");
  };

  return (
    <Layout.Header className="bg-gray-100 border-b flex justify-between px-6">
      <div></div>
      <div>
        <Dropdown menu={{ items: menuItems, onClick: handleMenuClick }}>
          <Avatar className="bg-blue-600 text-blue-50 cursor-pointer">
            {"A"}
          </Avatar>
        </Dropdown>
      </div>
    </Layout.Header>
  );
}

export default Header;
