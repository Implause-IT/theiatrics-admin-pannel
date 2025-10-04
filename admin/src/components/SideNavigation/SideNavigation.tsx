import React from "react";
import { Layout, Menu } from "antd";
import clsx from "clsx";
import { ChevronLeft, WalletCards } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { list } from "./SideNavigator.utils";

function SideNavigation() {
  const navigate = useNavigate();

  const [isCollapsed, setIsCollapsed] = useState(true);

  return (
    <Layout.Sider
      className="!bg-gray-100 border-r"
      width={256}
      collapsible={true}
      defaultCollapsed={true}
      trigger={
        <button className="bg-gray-100 border-r w-full h-full">
          <ChevronLeft
            rotate={120}
            className={clsx(
              "text-gray-500 mx-auto",
              isCollapsed && "rotate-180"
            )}
          />
        </button>
      }
      onCollapse={(value) => setIsCollapsed(value)}
    >
      <div className="border-b h-16 px-6">
        <div className="flex items-center gap-2 h-full">
          <WalletCards className="flex-shrink-0" />
          <span
            className={clsx("text-lg font-semibold", isCollapsed && "hidden")}
          >
            Implause Admin
          </span>
        </div>
      </div>
      <Menu
        items={list}
        mode="inline"
        onClick={(info) => navigate(info.key)}
        className="bg-inherit !border-none py-2"
      />
    </Layout.Sider>
  );
}

export default SideNavigation;
