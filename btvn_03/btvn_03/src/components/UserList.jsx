import { useEffect, useState } from "react"
import { getUsers } from "../services/useService";

export default function UserList() {
  const [user, setUser] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);

        const data = await getUsers();

        setUser(data);
      } catch (error) {
        setError("Lỗi API")
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  const filteredUsers = user.filter(
    (user) =>
      user.name
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  return (
    <>
      <h2>User Search</h2>

      <input
        type="text"
        placeholder="Search user..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {!loading &&
        !error &&
        filteredUsers.map((user) => (
          <div key={user.id}>
            <p>{user.name}</p>
            <p>{user.email}</p>
            <hr />
          </div>
        ))}
    </>
  )
}
