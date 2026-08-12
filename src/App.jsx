import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState(1);

  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  // Fetch Users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      setUsers(data);

      console.log(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://dummyjson.com/products"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      setProducts(data.products);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load users when Task 1-6 or 10 is selected
  useEffect(() => {
    if (
      task === 1 ||
      task === 2 ||
      task === 3 ||
      task === 4 ||
      task === 5 ||
      task === 6 ||
      task === 10
    ) {
      fetchUsers();
    }

    if (task === 7 || task === 8 || task === 9) {
      fetchProducts();
    }
  }, [task]);

  // Search products
  const filteredProducts = products.filter((product) =>
    product.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">

      <h1>API Calls in React</h1>

      {/* Task Buttons */}

      <div className="task-buttons">

        <button
          className={task === 1 ? "active" : ""}
          onClick={() => setTask(1)}
        >
          Task 1
        </button>

        <button
          className={task === 2 ? "active" : ""}
          onClick={() => setTask(2)}
        >
          Task 2
        </button>

        <button
          className={task === 3 ? "active" : ""}
          onClick={() => setTask(3)}
        >
          Task 3
        </button>

        <button
          className={task === 4 ? "active" : ""}
          onClick={() => setTask(4)}
        >
          Task 4
        </button>

        <button
          className={task === 5 ? "active" : ""}
          onClick={() => setTask(5)}
        >
          Task 5
        </button>

        <button
          className={task === 6 ? "active" : ""}
          onClick={() => setTask(6)}
        >
          Task 6
        </button>

        <button
          className={task === 7 ? "active" : ""}
          onClick={() => setTask(7)}
        >
          Task 7
        </button>

        <button
          className={task === 8 ? "active" : ""}
          onClick={() => setTask(8)}
        >
          Task 8
        </button>

        <button
          className={task === 9 ? "active" : ""}
          onClick={() => setTask(9)}
        >
          Task 9
        </button>

        <button
          className={task === 10 ? "active" : ""}
          onClick={() => setTask(10)}
        >
          Task 10
        </button>

      </div>

      {/* TASK 1 */}

      {task === 1 && (
        <div className="task-card">

          <h2>Task 1: Fetch Users API</h2>

          <p>
            Users are fetched from API and printed
            in the browser console.
          </p>

          <button onClick={fetchUsers}>
            Fetch Users
          </button>

          <p className="info">
            Open browser Console to see the users.
          </p>

        </div>
      )}

      {/* TASK 2 */}

      {task === 2 && (
        <div className="task-card">

          <h2>Task 2: Display User Names</h2>

          {loading && <p>Loading...</p>}

          <div className="user-list">

            {users.map((user) => (
              <div className="user-item" key={user.id}>
                {user.name}
              </div>
            ))}

          </div>

        </div>
      )}

      {/* TASK 3 */}

      {task === 3 && (
        <div className="task-card">

          <h2>Task 3: Display User Emails</h2>

          {loading && <p>Loading...</p>}

          <div className="user-list">

            {users.map((user) => (
              <div className="user-item" key={user.id}>
                {user.email}
              </div>
            ))}

          </div>

        </div>
      )}

      {/* TASK 4 */}

      {task === 4 && (
        <div className="task-card">

          <h2>Task 4: First 5 Users</h2>

          {users.slice(0, 5).map((user) => (
            <div className="user-item" key={user.id}>
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </div>
          ))}

        </div>
      )}

      {/* TASK 5 */}

      {task === 5 && (
        <div className="task-card">

          <h2>Task 5: Loading Message</h2>

          {loading ? (
            <div className="loading">
              Loading users...
            </div>
          ) : (
            <div>
              <p>Users loaded successfully.</p>

              <button onClick={fetchUsers}>
                Fetch Again
              </button>
            </div>
          )}

        </div>
      )}

      {/* TASK 6 */}

      {task === 6 && (
        <div className="task-card">

          <h2>Task 6: API Error Handling</h2>

          {error ? (
            <div className="error">
              Error: {error}
            </div>
          ) : (
            <div>
              <p className="success">
                API connected successfully.
              </p>

              <button onClick={fetchUsers}>
                Fetch Users
              </button>
            </div>
          )}

        </div>
      )}

      {/* TASK 7 */}

      {task === 7 && (
        <div className="task-card">

          <h2>Task 7: Display Product API</h2>

          {loading && <p>Loading products...</p>}

          <div className="product-list">

            {products.map((product) => (
              <div
                className="product-simple"
                key={product.id}
              >
                {product.title}
              </div>
            ))}

          </div>

        </div>
      )}

      {/* TASK 8 */}

      {task === 8 && (
        <div className="task-card wide">

          <h2>Task 8: Product Cards</h2>

          <div className="product-grid">

            {products.map((product) => (
              <div
                className="product-card"
                key={product.id}
              >

                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <h3>{product.title}</h3>

                <p>
                  ₹{product.price}
                </p>

                <span>
                  {product.category}
                </span>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* TASK 9 */}

      {task === 9 && (
        <div className="task-card wide">

          <h2>Task 9: Search API Data</h2>

          <input
            className="search"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="product-grid">

            {filteredProducts.map((product) => (
              <div
                className="product-card"
                key={product.id}
              >

                <img
                  src={product.thumbnail}
                  alt={product.title}
                />

                <h3>{product.title}</h3>

                <p>
                  ₹{product.price}
                </p>

              </div>
            ))}

          </div>

        </div>
      )}

      {/* TASK 10 */}

      {task === 10 && (
        <div className="task-card wide">

          <h2>Task 10: API Dashboard</h2>

          <div className="stats">

            <div className="stat-card">
              <h3>{users.length}</h3>
              <p>Total Users</p>
            </div>

            <div className="stat-card">
              <h3>{products.length}</h3>
              <p>Total Products</p>
            </div>

            <div className="stat-card">
              <h3>2</h3>
              <p>API Sources</p>
            </div>

          </div>

          <h3 className="dashboard-title">
            Recent Users
          </h3>

          <div className="user-list">

            {users.slice(0, 5).map((user) => (
              <div
                className="user-item"
                key={user.id}
              >
                <strong>{user.name}</strong>
                <p>{user.email}</p>
              </div>
            ))}

          </div>

        </div>
      )}

    </div>
  );
}

export default App;