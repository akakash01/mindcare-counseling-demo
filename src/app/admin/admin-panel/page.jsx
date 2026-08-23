"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

import PageLoader from "@/components/PageLoader";
import usersData from "@/data/users.json";

export default function AdminUserTable() {
    const router = useRouter();

    const [users, setUsers] = useState([]);
    const [user, setUser] = useState(null);
    const [expandedEmail, setExpandedEmail] = useState(null);
    const [search, setSearch] = useState("");
    const [accessGranted, setAccessGranted] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");

        // User not found
        if (!storedUser) {
            toast.error("User not found");
            router.push("/");
            return;
        }

        try {
            const storedUserData = JSON.parse(storedUser);

            // Save logged-in user
            setUser(storedUserData);

            // Check admin access
            if (storedUserData?.role === "admin") {
                setUsers(usersData);
                setAccessGranted(true);
            } else {
                toast.error("Not Allowed");
                router.push("/");
            }
        } catch (error) {
            console.error("Invalid user data:", error);

            toast.error("Invalid user data");
            router.push("/");
        }
    }, [router]);

    // Search users
    const filteredUsers = users.filter((item) => {
        const searchValue = search.toLowerCase().trim();

        return (
            item.name?.toLowerCase().includes(searchValue) ||
            item.email?.toLowerCase().includes(searchValue) ||
            item.clientId?.toLowerCase().includes(searchValue)
        );
    });

    // Authentication check
    if (!accessGranted) {
        return <PageLoader />;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        👥 User Management Panel
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage and view registered users.
                    </p>
                </div>

                {/* Search */}
                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Search by name, email, or client ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="
                            w-full
                            rounded-xl
                            border border-gray-200
                            bg-white
                            px-4 py-3
                            text-sm
                            shadow-sm
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "
                    />
                </div>

                {/* User count */}
                <div className="mb-3 text-sm text-gray-500">
                    Showing{" "}
                    <span className="font-semibold text-gray-900">
                        {filteredUsers.length}
                    </span>{" "}
                    users
                </div>

                {/* Table */}
                <div className="overflow-hidden rounded-xl bg-white shadow">
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm sm:text-base">

                            <thead className="bg-gray-100 text-gray-800">
                                <tr>
                                    <th className="p-3 text-left">
                                        Name
                                    </th>

                                    <th className="p-3 text-left">
                                        Email
                                    </th>

                                    <th className="p-3 text-left">
                                        Client ID
                                    </th>

                                    <th className="p-3 text-left">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredUsers.map((item) => (
                                    <UserRow
                                        key={item.id || item.email}
                                        user={item}
                                        expanded={
                                            expandedEmail === item.email
                                        }
                                        setExpandedEmail={
                                            setExpandedEmail
                                        }
                                    />
                                ))}

                                {filteredUsers.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="p-8 text-center text-gray-500"
                                        >
                                            No users found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* --------------------------------
   User Row
-------------------------------- */

function UserRow({
    user,
    expanded,
    setExpandedEmail,
}) {
    const handleToggle = () => {
        setExpandedEmail(
            expanded ? null : user.email
        );
    };

    return (
        <>
            {/* Main Row */}
            <tr
                onClick={handleToggle}
                className="
                    cursor-pointer
                    border-b
                    border-gray-100
                    transition
                    hover:bg-gray-50
                "
            >
                <td className="p-3 font-medium text-gray-900">
                    {user.name || "N/A"}
                </td>

                <td className="max-w-[250px] break-words p-3 text-gray-600">
                    {user.email || "N/A"}
                </td>

                <td className="p-3 text-gray-600">
                    {user.clientId || "N/A"}
                </td>

                <td className="p-3 font-semibold text-blue-600">
                    {expanded ? "▲ Hide" : "▼ View"}
                </td>
            </tr>

            {/* Expanded Details */}
            {expanded && (
                <tr className="bg-gray-50">
                    <td
                        colSpan={4}
                        className="p-4"
                    >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                            <Detail
                                label="Name"
                                value={user.name}
                            />

                            <Detail
                                label="Email"
                                value={user.email}
                            />

                            <Detail
                                label="Client ID"
                                value={user.clientId}
                            />

                            <Detail
                                label="User ID"
                                value={user.id}
                            />

                            {user.role && (
                                <Detail
                                    label="Role"
                                    value={user.role}
                                />
                            )}
                        </div>
                    </td>
                </tr>
            )}
        </>
    );
}

/* --------------------------------
   Detail Component
-------------------------------- */

function Detail({ label, value }) {
    return (
        <div className="rounded-lg border bg-white p-3">
            <p className="text-xs font-medium uppercase text-gray-400">
                {label}
            </p>

            <p className="mt-1 break-words text-sm font-medium text-gray-800">
                {value || "N/A"}
            </p>
        </div>
    );
}