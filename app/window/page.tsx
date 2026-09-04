"use client";
import { useEffect, useState } from "react";

export default function BrowserInfo() {
    const [url, setUrl] = useState("");
    const [title, setTitle] = useState("");
    const [browser, setBrowser] = useState("");
    const [localData, setLocalData] = useState("");

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setUrl(window.location.href);
            setTitle(document.title);
            setBrowser(window.navigator.userAgent);

            localStorage.setItem("username", "PESU");
            setLocalData(localStorage.getItem("username") ?? "");
        }, 0);

        return () => window.clearTimeout(timer);
    }, []);

    return (
        <div>
            <h1>Browser Information</h1>
            <p><strong>Window URL:</strong> {url}</p>
            <p><strong>Page Title:</strong> {title}</p>
            <p><strong>Browser:</strong> {browser}</p>
            <p><strong>Local Username:</strong> {localData}</p>
        </div>
    );
}