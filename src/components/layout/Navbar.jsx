import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Search,
  LogOut,
  User,
} from "lucide-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useTask } from "../../context/TaskContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  const {
    search,
    setSearch,
    notifications,
  } = useTask();

  const location = useLocation();
  const navigate = useNavigate();

  const [showProfile, setShowProfile] =
    useState(false);

  const [showNotifications, setShowNotifications] =
    useState(false);

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  let title = "Board";
  let subtitle =
    "Manage your project tasks efficiently";

  if (location.pathname === "/board") {
    title = "Kanban Board";
    subtitle =
      "Organize and manage your project tasks";
  }

  if (location.pathname === "/profile") {
    title = "My Profile";
    subtitle =
      "Manage your account information";
  }

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setShowProfile(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setShowNotifications(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      {/* Left */}

      <div>

        <h2 className="text-3xl font-bold text-slate-800">
          {title}
        </h2>

        <p className="text-slate-500 text-sm">
          {subtitle}
        </p>

      </div>

      {/* Right */}

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="hidden lg:flex items-center bg-slate-100 rounded-xl px-3 py-2">

          <Search
            size={18}
            className="text-slate-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            type="text"
            placeholder="Search tasks..."
            className="bg-transparent outline-none px-2 w-56"
          />

        </div>

        {/* Notifications */}

        <div
          className="relative"
          ref={notificationRef}
        >

          <button
            onClick={() =>
              setShowNotifications(
                !showNotifications
              )
            }
            className="relative p-2 rounded-lg hover:bg-slate-100 transition"
          >

            <Bell
              size={22}
              className="text-slate-600"
            />

            {notifications.length > 0 && (

              <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[10px] px-1.5">

                {notifications.length}

              </span>

            )}

          </button>

          {showNotifications && (

            <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-xl border z-50">

              <div className="p-4 border-b font-semibold">

                Notifications

              </div>

              {notifications.length === 0 ? (

                <p className="p-4 text-slate-500">

                  No notifications

                </p>

              ) : (

                notifications.map((item) => (

                  <div
                    key={item.id}
                    className="p-4 border-b text-sm hover:bg-slate-50"
                  >

                    {item.message}

                  </div>

                ))

              )}

            </div>

          )}

        </div>

        {/* Profile */}

        <div
          className="relative"
          ref={profileRef}
        >

          <button
            onClick={() =>
              setShowProfile(!showProfile)
            }
            className="flex items-center gap-3"
          >

            {user?.image ? (

              <img
                src={user.image}
                alt=""
                className="w-11 h-11 rounded-full object-cover border-2 border-blue-600"
              />

            ) : (

              <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">

                {user?.name?.charAt(0)}

              </div>

            )}

            <div className="hidden md:block text-left">

              <p className="font-semibold">

                {user?.name}

              </p>

              <p className="text-sm text-slate-500">

                {user?.email}

              </p>

            </div>

          </button>

          {showProfile && (

            <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-xl border overflow-hidden z-50">

              <button
                onClick={() => {
                  navigate("/profile");
                  setShowProfile(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-100"
              >

                <User size={18} />

                My Profile

              </button>

              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
              >

                <LogOut size={18} />

                Logout

              </button>

            </div>

          )}

        </div>

      </div>

    </header>
  );
}