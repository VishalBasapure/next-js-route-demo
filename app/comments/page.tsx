"use client";
import { useState, useEffect } from "react";

type Comment = {
    id: number;
    email: string;
    body: string;
};

export default function Comments() {
    const [comments, setComments] = useState<Comment[]>([]);

    useEffect(() => {
        async function loadComments() {
            const response = await fetch("https://jsonplaceholder.typicode.com/comments");
            if (!response.ok) {
                throw new Error("Failed to load comments");
            }
            const data: Comment[] = await response.json();
            setComments(data);
        }

        loadComments();
    }, []);

    return (
        <div>
            {comments.map((comment) => (
                <p key={comment.id}>
                    <b>ID:</b> {comment.id}
                    <br />
                    User Email: {comment.email}
                    <br />
                    Comment: {comment.body}
                </p>
            ))}
        </div>
    );
}