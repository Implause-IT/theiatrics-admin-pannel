import React from "react";
import { Layout as AntLayout } from "antd";
import { Outlet } from "react-router-dom";

import SideNavigation from "../SideNavigation/SideNavigation";

import Header from "./Header";

const { Content } = AntLayout;

function Layout() {
  return (
    <AntLayout hasSider={true} className="h-screen overflow-hidden">
      <SideNavigation />
      <AntLayout>
        <Header />
        <Content className="bg-white overflow-auto">
          <Outlet />
        </Content>
      </AntLayout>
    </AntLayout>
  );
}

export default Layout;
