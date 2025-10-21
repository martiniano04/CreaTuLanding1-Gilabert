import React from "react";

const ItemListContainer = ({ greeting }) => {
  return (
    <div style={styles.container}>
      <h2>{greeting}</h2>
      <p>Próximamente verás aquí nuestro catálogo de productos 🛍️</p>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    padding: "0 20px",
  },
};

export default ItemListContainer;
