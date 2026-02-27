import React, { useState, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch(`${API_URL}/api/admin/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.success) setUsers(data.users);
      } catch (err) {
        console.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Registered Users</h2>

      {loading ? (
        <p className="text-white/50">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-white/80">
            <thead>
              <tr className="border-b border-white/10 text-white/40 text-left">
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Business</th>
                <th className="py-3 px-4">Services</th>
                <th className="py-3 px-4">Logo URL</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={user._id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 px-4">{i + 1}</td>
                  <td className="py-3 px-4">{user.name || "---"}</td>
                  <td className="py-3 px-4">{user.email || "---"}</td>
                  <td className="py-3 px-4">{user.phone || "---"}</td>
                  <td className="py-3 px-4">{user.business_name || "---"}</td>
                  <td className="py-3 px-4">{user.services || "---"}</td>
                  <td className="py-3 px-4">
                    {user.logo_url ? (
                      <a href={user.logo_url} target="_blank" className="text-orange-500 underline">View</a>
                    ) : "---"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <p className="text-center text-white/30 py-10">No users found</p>
          )}
        </div>
      )}
    </div>
  );
}