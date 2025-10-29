import React, { useState, useEffect } from "react";
// Import axios if you plan to make API calls
// import axios from "../api/axios";
import "./PurchaseOrders.css";

const PurchaseOrders = () => {
  // Use useState to manage orders
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true); // Add loading state
  const [error, setError] = useState(''); // Add error state

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError('');
      try {
        // --- Replace with actual API call ---
        // const response = await axios.get("/api/po");
        // setOrders(response.data);
        // ------------------------------------

        // Using mock data for now
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        const data = [
          {
            id: 1, // Changed to _id if using MongoDB later
            poId: 101, // Added poId field as it's in the model
            vendor: "Tech Supplies Ltd",
            amount: 12500,
            date: "2025-10-10",
            status: "Pending",
          },
          {
            id: 2,
            poId: 102,
            vendor: "Office Depot",
            amount: 3200,
            date: "2025-10-05",
            status: "Approved",
          },
          {
            id: 3,
            poId: 103,
            vendor: "CloudSoft Pvt Ltd",
            amount: 9800,
            date: "2025-09-30",
            status: "Rejected",
          },
        ];
        setOrders(data);
      } catch (err) {
          console.error("Error fetching purchase orders:", err);
          setError("Failed to load purchase orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Function to handle approving an order
  const handleApprove = async (id) => {
    // Update local state first for immediate UI feedback
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: "Approved" } : order
      )
    );

    // --- Simulate or make actual API call ---
    try {
      // await axios.put(`/api/po/${id}/status`, { status: "Approved" });
      console.log(`Order ${id} approved (simulated).`);
    } catch (err) {
      console.error("Error approving order:", err);
      // Revert state if API call fails
      setError(`Failed to approve order ${id}.`);
      setOrders(
        orders.map((order) =>
          order.id === id ? { ...order, status: "Pending" } : order // Revert
        )
      );
    }
    // ------------------------------------
  };

  // Function to handle rejecting an order
  const handleReject = async (id) => {
    // Update local state
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: "Rejected" } : order
      )
    );

     // --- Simulate or make actual API call ---
    try {
      // await axios.put(`/api/po/${id}/status`, { status: "Rejected" });
      console.log(`Order ${id} rejected (simulated).`);
    } catch (err) {
      console.error("Error rejecting order:", err);
      setError(`Failed to reject order ${id}.`);
      // Revert state if API call fails
      setOrders(
        orders.map((order) =>
          order.id === id ? { ...order, status: "Pending" } : order // Revert
        )
      );
    }
    // ------------------------------------
  };

  // --- Render Logic ---
  if (loading) {
    return <div className="po-container"><p className="loading">Loading purchase orders...</p></div>;
  }

  if (error) {
     return <div className="po-container"><p className="error">{error}</p></div>;
  }


  return (
    <div className="po-container">
      <h2>Purchase Orders</h2>
       {/* Display error messages */}
       {error && !loading && <p className="error">{error}</p>}


      <div className="po-card">
        <table className="po-table">
          <thead>
            <tr>
              {/* Added PO ID column header */}
              <th>PO ID</th>
              <th>Vendor</th>
              <th>Amount ($)</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && !loading ? (
                <tr><td colSpan="6" className="empty">No purchase orders found.</td></tr>
            ) : (
                orders.map((order) => (
                <tr key={order.id}>
                    {/* Display poId from data */}
                    <td>{order.poId || order.id}</td>
                    <td>{order.vendor}</td>
                    <td>{order.amount.toLocaleString()}</td>
                    {/* Format date properly */}
                    <td>{new Date(order.date).toLocaleDateString("en-US", { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                    <td>
                    <span className={`status ${order.status.toLowerCase()}`}>
                        {order.status}
                    </span>
                    </td>
                    <td>
                    {order.status === "Pending" ? (
                        <>
                        {/* Add onClick handlers */}
                        <button
                            className="approve-btn"
                            onClick={() => handleApprove(order.id)}
                        >
                            Approve
                        </button>
                        <button
                            className="reject-btn"
                            onClick={() => handleReject(order.id)}
                        >
                            Reject
                        </button>
                        </>
                    ) : (
                        <span className="no-action">—</span>
                    )}
                    </td>
                </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PurchaseOrders;