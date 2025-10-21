import React from "react";

const CartWidget = () => {
  return (
    <div style={styles.container} title="Carrito">
      <span style={styles.icon}>🛒</span>
      <span style={styles.count}>3</span>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
  },
  icon: {
    fontSize: "1.8rem",
  },
  count: {
    marginLeft: "6px",
    backgroundColor: "#ff4d4d",
    borderRadius: "50%",
    color: "white",
    fontSize: "0.8rem",
    padding: "4px 7px",
  },
};

export default CartWidget;
