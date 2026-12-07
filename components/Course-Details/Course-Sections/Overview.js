"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/Context";

const Overview = ({ checkMatchCourses }) => {
  const { isLightTheme } = useAppContext();
  const [isExpanded, setIsExpanded] = useState(false);
  const title = checkMatchCourses?.title || "Course Overview";
  const desc = checkMatchCourses?.desc || checkMatchCourses?.description || "";
  const overviewList = checkMatchCourses?.overviewList || [];

  const isLong = desc && desc.length > 280;

  return (
    <div
      className="rbt-course-feature-box overview-wrapper rbt-shadow-box mt--30"
      id="overview"
      style={{
        borderRadius: "14px",
        background: isLightTheme ? "#ffffff" : "var(--color-bodyest)",
        padding: "30px",
        border: isLightTheme ? "1px solid #eef2f6" : "1px solid var(--dark-color-border)",
        boxShadow: isLightTheme ? "0 4px 20px rgba(0,0,0,0.04)" : "var(--dark-shadow-3)",
      }}
    >
      <div className="rbt-course-feature-inner">
        <div className="section-title mb--20">
          <h4
            className="rbt-title-style-3"
            style={{ fontSize: "20px", fontWeight: "700", color: isLightTheme ? "#1e293b" : "#ffffff" }}
          >
            {title}
          </h4>
        </div>

        <div style={{ position: "relative" }}>
          <p
            style={{
              fontSize: "15px",
              lineHeight: "1.75",
              color: isLightTheme ? "#475569" : "var(--color-white-dark)",
              margin: 0,
              whiteSpace: "pre-line",
              ...(isLong && !isExpanded
                ? {
                    display: "-webkit-box",
                    WebkitLineClamp: 4,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }
                : {}),
            }}
          >
            {desc}
          </p>

          {isLong && (
            <div style={{ marginTop: "14px" }}>
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                style={{
                  border: "none",
                  background: "transparent",
                  color: isLightTheme ? "#9333ea" : "#c084fc",
                  fontWeight: "700",
                  fontSize: "14px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 0",
                }}
              >
                {isExpanded ? (
                  <>
                    View Less <i className="feather-chevron-up"></i>
                  </>
                ) : (
                  <>
                    View More <i className="feather-chevron-down"></i>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {overviewList && overviewList.length > 0 && (
          <div
            className="rbt-course-feature-box mt--30 pt--20"
            style={{ borderTop: isLightTheme ? "1px solid #f1f5f9" : "1px solid var(--dark-color-border)" }}
          >
            <h5
              className="rbt-title-style-3 mb--15"
              style={{ fontSize: "16px", fontWeight: "700", color: isLightTheme ? "#1e293b" : "#ffffff" }}
            >
              What You Will Learn
            </h5>
            <ul className="rbt-list-style-1">
              {overviewList.map((item, idx) => (
                <li
                  key={idx}
                  style={{
                    marginBottom: "10px",
                    fontSize: "14px",
                    color: isLightTheme ? "#475569" : "var(--color-white-dark)",
                  }}
                >
                  <i
                    className="feather-check"
                    style={{ color: isLightTheme ? "#9333ea" : "#c084fc", fontWeight: "bold" }}
                  ></i>
                  {typeof item === "string" ? item : item.listItem}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Overview;
