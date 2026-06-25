import React, { useState } from "react";
import "./App.css";
import errorIcon from "./assets/icon-error.svg";

interface ItemInterface {
    id: number;
    type: string;
    value: string;
    placeholder: string;
    onChange: (id: number, value: string) => void;
    error: string;
}

function Item({
    id,
    type,
    value,
    placeholder,
    onChange,
    error,
}: ItemInterface) {
    return (
        <div className="block__right--input-div">
            <input
                className={`${error ? "error-input" : ""}`}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange(id, e.target.value)}
            />
            {error ? (
                <img
                    className="block__right--error-icon"
                    src={errorIcon}
                    alt="iconError"
                />
            ) : (
                ""
            )}
            <div className="block__right--error-text">{error ? error : ""}</div>
        </div>
    );
}

function App() {
    const validateEmail = (email: string) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    function handleChange(id: number, value: string) {
        setItems(
            items.map((item) => {
                return item.id == id
                    ? { ...item, value: value, error: "" }
                    : item;
            }),
        );
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log("submit");

        const updatedItems = items.map((item) => {
            if (!item.value?.trim()) {
                return {
                    ...item,
                    error: `${item.placeholder} cannot be empty`,
                };
            }

            if (item.id === 3 && !validateEmail(item.value)) {
                return {
                    ...item,
                    error: "Looks like this is not an email",
                };
            }
            return { ...item, error: "" };
        });

        setItems(updatedItems);

        const hasErrors = updatedItems.some((item) => item.error);

        if (hasErrors) {
            setItems(updatedItems);
            return;
        }

        setItems(
            updatedItems.map((item) => ({
                ...item,
                value: "",
                error: "",
            })),
        );
    }

    const [items, setItems] = useState([
        {
            id: 1,
            type: "text",
            placeholder: "First Name",
            value: "",
            error: "",
        },
        {
            id: 2,
            type: "text",
            placeholder: "Last Name",
            value: "",
            error: "",
        },
        {
            id: 3,
            type: "text",
            placeholder: "Email",
            value: "",
            error: "",
        },
        {
            id: 4,
            type: "password",
            placeholder: "Password",
            value: "",
            error: "",
        },
    ]);

    return (
        <>
            <div className="block">
                <div className="block__left">
                    <h1>Learn to code by watching others</h1>
                    <p>
                        See how experienced developers solve problems in
                        real-time. Watching scripted tutorials is great, but
                        understanding how developers think is invaluable.
                    </p>
                </div>
                <div className="block__right">
                    <div className="block__right--offer">
                        <span>Try it free 7 days </span>
                        then $20/mo. thereafter
                    </div>
                    <div className="block__right--form">
                        <form onSubmit={handleSubmit} noValidate>
                            {items.map((item) => (
                                <Item
                                    type={item.type}
                                    key={item.id}
                                    id={item.id}
                                    value={item.value}
                                    placeholder={item.placeholder}
                                    onChange={handleChange}
                                    error={item.error}
                                ></Item>
                            ))}
                            <button type="submit" className="submit-btn">
                                Claim your free trial
                            </button>
                        </form>
                        <div className="block__right--text">
                            <span>
                                By clicking the button, you are agreeing to
                                our{" "}
                            </span>
                            <a href="#">Terms and Services</a>
                        </div>
                    </div>
                </div>
            </div>
            <footer className="attribution">
                Challenge by{" "}
                <a
                    href="https://www.frontendmentor.io?ref=challenge"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Frontend Mentor
                </a>
                . Coded by{" "}
                <a
                    href="https://github.com/ShamardinaEM"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    ShamardinaEM
                </a>
                .
            </footer>
        </>
    );
}

export default App;
