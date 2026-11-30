
import { useState, useEffect } from "react";
import { useNavigate  } from "react-router-dom";
import "./assets/css/OutgoingUser.css";
import API from "./api";

function OutgoingUser() {
    const navigate = useNavigate();
    const [application, setapplication] = useState(null);
    const [loading, setloading] = useState(false);
    const [message, setmessage] = useState("");

    async function OutgoingStatus() {
        setloading(true);
        setmessage("");

        try {
            const token = localStorage.getItem("pietoken");

            const response = await fetch(`${API}/api/outgoing`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization :`Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch status");
            }

            setapplication(data.application);

        } catch (error) {
            setmessage(error.message);
        } finally {
            setloading(false);
        }
    }

    useEffect(() => {
        OutgoingStatus();
    }, []);

    if (loading && !application) {
        return <p className="outgoing-state outgoing-loading">Checking application status...</p>;
    }

    if (message) {
        return (
            <div className="outgoing-error-state">
                <p className="outgoing-state outgoing-error">{message}</p>
                <button className="outgoing-retry-button" onClick={OutgoingStatus}>Try Again</button>
            </div>
        );
    }

    if (!application) {
        return null;
    }

    return (
        <div className="outgoing-page">
             <button className="outgoing-back-button" onClick={() => navigate(-1)}>Back</button>
            <h3 className="outgoing-page-title">Provider Application Status</h3>

            <p className="outgoing-user-name">Name: {application.name}</p>

            {application.status === "pending" && (
                <p className="outgoing-status-message outgoing-status-pending">Your request is waiting for Admin approval.</p>
            )}

            {application.status === "approved" && (
                <p className="outgoing-status-message outgoing-status-approved">You are approved! You can now upload food.</p>
            )}

            {application.status === "rejected" && (
                <p className="outgoing-status-message outgoing-status-rejected">Your request has been rejected.</p>
            )}

            {application.status === "none" && (
                <p className="outgoing-status-message outgoing-status-none">You haven't submitted a provider request yet.</p>
            )}

            <p className="outgoing-status-value">Status: {application.status}</p>

            <button className="outgoing-refresh-button" onClick={OutgoingStatus} disabled={loading}>
                {loading ? "Refreshing..." : "Refresh Status"}
            </button>
        </div>
    );
}

export default OutgoingUser;
