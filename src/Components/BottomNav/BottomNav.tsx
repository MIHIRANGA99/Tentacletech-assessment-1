import React from "react";
import { INavButton } from "../../types/NavButtonTypes";
import { useNavigate, useLocation } from "react-router";

type Props = {
  navButtons: INavButton[];
};

const BottomNav = (props: Props) => {
  let navigate = useNavigate();
  const browserLocation = useLocation();

  const navigateTo = (path: string) => {
    navigate(path);
  };

  return (
    <div className="fixed z-50 md:space-x-2 bottom-0 w-full bg-gray-100 md:bg-transparent p-4 justify-around flex md:justify-end md:w-full">
      {props.navButtons.map((item, index) => (
        <button
          className="w-1/2 md:w-auto md:flex-none md:p-4 md:bg-blue-200 md:shadow-md md:rounded-full flex-1 justify-center items-center"
          onClick={() => navigateTo(item.path)}
          key={index}
        >
          <div className="flex justify-center">
            <item.icon
              className="w-8"
              fill={browserLocation.pathname === item.path ? "black" : "gray"}
            />
          </div>
          <label
            className={
              browserLocation.pathname === item.path
                ? "text-black"
                : "text-gray-500"
            }
          >
            {item.label}
          </label>
        </button>
      ))}
    </div>
  );
};

export default BottomNav;
