    import React from "react";
    import "./Card.css";

    const Card = ({ name, title, salary }) => {
    return (
        <div className="parent">
        <div className="top">
            <img
            src="https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg"
            alt="logo"
            />
            <button>
            Save{" "}
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="black"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-bookmark-icon lucide-bookmark"
            >
                <path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />
            </svg>
            </button>
        </div>
        <div className="center">
            <div id="comp-name">
            <h4>{name} </h4>
            <span>20 days ago.</span>
            </div>
            <div id="job-title">
            <h3>{title} </h3>
            <div id="job-type">
                <span>Remote </span>
                <span>Part-Time.</span>
            </div>
            </div>
        </div>
        <div className="bottom">
            <div id="salary">
            <h3>${salary}/hr </h3>
            <span>Cost per hour</span>
            </div>
            <button>Apply Now</button>
        </div>
        </div>
    );
    };

    export default Card;
