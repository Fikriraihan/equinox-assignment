import React from "react";
import { SidebarTrigger } from "./ui/sidebar";
import { LanguageSwitch } from "./language-switch";

const TopNavbar = () => {
  return (
    <div className="w-full bg-sidebar p-4 flex items-center justify-between">
      <SidebarTrigger />
      <LanguageSwitch />
    </div>
  );
};

export default TopNavbar;
