import React from "react";
import "./../styles/Checkout.css";

export default function Checkout() {
  return (
    <div className="checkout-container">
      <h1>Checkout de tu reserva</h1>
      <p>Aquí completás tus datos y elegís el método de pago.</p>

      <form>
        <label htmlFor="nombre">Nombre completo</label>
        <input type="text" id="nombre" placeholder="Tu nombre" />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" placeholder="ejemplo@mail.com" />

        <label htmlFor="telefono">Teléfono</label>
        <input type="tel" id="telefono" placeholder="123-456-789" />

        <label htmlFor="metodo">Método de pago</label>
        <select id="metodo">
          <option value="paypal">PayPal</option>
          <option value="tarjeta">Tarjeta de crédito</option>
        </select>

        {/* Botón exclusivo para checkout */}
        <button type="submit" className="btn-checkout">
          Simular pago
        </button>
      </form>
    </div>
  );
}
