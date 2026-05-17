import React, { useEffect, useRef, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext, contactConfig, socialprofils } from "../content_option";
import Themetoggle from "../components/themetoggle";

const Headermain = () => {
  const [isActive, setActive] = useState("false");
  const [isHidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const phoneHref = contactConfig.YOUR_FONE
    ? `tel:${contactConfig.YOUR_FONE.replace(/\s+/g, "")}`
    : "";

  const handleToggle = () => {
    setActive(!isActive);
    document.body.classList.toggle("ovhidden");
  };

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY || 0;
      const threshold = 20;
      if (current > lastScrollY.current && current > threshold) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`fixed-top site__header ${isHidden ? "header--hidden" : ""}`}>
        <div className="d-flex align-items-center justify-content-between">
          <Link  className="navbar-brand nav_ac" to="/">
            {logotext}
          </Link>
          <div className="d-flex align-items-center">
          <Themetoggle />
          <button className="menu__button  nav_ac" onClick={handleToggle}>
            {!isActive ? <VscClose /> : <VscGrabber />}
          </button>
          
          </div>
        </div>

        <div className={`site__navigation ${!isActive ? "menu__opend" : ""}`}>
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  <li className="menu_item ">
                  <Link  onClick={handleToggle} to="/" className="my-3">Home</Link>
                  </li>
                  <li className="menu_item">
                    <Link  onClick={handleToggle} to="/portfolio" className="my-3"> Portfolio</Link>
                  </li>
                  <li className="menu_item">
                  <Link onClick={handleToggle} to="/about" className="my-3">About</Link>
                  </li>
                  <li className="menu_item">
                  <Link onClick={handleToggle} to="/contact" className="my-3"> Contact</Link>
                  </li>
                </ul>
                <div className="menu_icon_row mt-4">
                  <a
                    href={`mailto:${contactConfig.YOUR_EMAIL}`}
                    className="menu_icon_link"
                    aria-label="Email"
                  >
                    <i className="fa-solid fa-envelope"></i>
                  </a>
                  <a
                    href={phoneHref}
                    className="menu_icon_link"
                    aria-label="Phone"
                  >
                    <i className="fa-solid fa-phone"></i>
                  </a>
                </div>
                <div className="menu_icon_row mt-3">
                  {Object.entries(socialprofils).map(([platform, url]) => {
                    const iconClass =
                      platform === "github"
                        ? "fa-brands fa-github"
                        : platform === "linkedin"
                        ? "fa-brands fa-linkedin-in"
                        : "fa-solid fa-circle";
                    return (
                      <a
                        key={platform}
                        href={url}
                        className="menu_icon_link"
                        aria-label={platform}
                      >
                        <i className={iconClass}></i>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <p className="copyright m-0">copyright __ {logotext}</p>
          </div>
        </div>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
      
    </>
  );
};

export default Headermain;
