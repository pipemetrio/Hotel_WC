import { useState } from 'react';


function App() {
  // Estados para manejar los valores del formulario
  const [huespedes, setHuespedes] = useState(1);
  const [dias, setDias] = useState(1);
  const [resultado, setResultado] = useState(null);

  // Tarifas definidas
  const TARIFAS = {
    INDIVIDUAL: 2500,
    DOBLE: 4600,
    FAMILIAR: 5200
  };

  const IVA = 0.19;

  // Función que realiza todos los cálculos
  const calcularPrecio = () => {
    let tarifaPorDia;
    let tipoHabitacion;

    // Determinar tarifa según cantidad de huéspedes
    if (huespedes === 1) {
      tarifaPorDia = TARIFAS.INDIVIDUAL;
      tipoHabitacion = 'Individual';
    } else if (huespedes === 2) {
      tarifaPorDia = TARIFAS.DOBLE;
      tipoHabitacion = 'Doble';
    } else {
      tarifaPorDia = TARIFAS.FAMILIAR;
      tipoHabitacion = 'Familiar';
    }

    // Cálculo del subtotal
    const subtotal = tarifaPorDia * dias;

    // Agregar IVA
    const totalConIVA = subtotal + (subtotal * IVA);

    // Determinar porcentaje de descuento
    let porcentajeDescuento;
    if (huespedes === 1) {
      porcentajeDescuento = 0.05;
    } else if (huespedes === 2) {
      porcentajeDescuento = 0.09;
    } else {
      porcentajeDescuento = 0.15;
    }

    // Calcular descuento
    const descuento = totalConIVA * porcentajeDescuento;

    // Precio final
    const precioFinal = totalConIVA - descuento;

    // Guardar resultado
    setResultado({
      tipoHabitacion: tipoHabitacion,
      tarifaPorDia: tarifaPorDia,
      subtotal: subtotal,
      iva: subtotal * IVA,
      totalConIVA: totalConIVA,
      porcentajeDescuento: porcentajeDescuento * 100,
      descuento: descuento,
      precioFinal: precioFinal
    });
  };

  // Función para formatear números como moneda
  const formatearDinero = (valor) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(valor);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>🏨 Hotel WC - Calculadora de Precios</h1>
        
        <div className="formulario">
          <div className="input-group">
            <label htmlFor="huespedes">
              👥 Cantidad de Huéspedes:
            </label>
            <input
              type="number"
              id="huespedes"
              min="1"
              max="10"
              value={huespedes}
              onChange={(e) => setHuespedes(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label htmlFor="dias">
              📅 Días de Estadía:
            </label>
            <input
              type="number"
              id="dias"
              min="1"
              max="365"
              value={dias}
              onChange={(e) => setDias(Number(e.target.value))}
            />
          </div>

          <button onClick={calcularPrecio} className="btn-calcular">
            Calcular Precio
          </button>
        </div>

        {resultado && (
          <div className="resultados">
            <h2>💰 Detalle de Cobro</h2>
            
            <div className="detalle">
              <div className="fila">
                <span>Tipo de Habitación:</span>
                <strong>{resultado.tipoHabitacion}</strong>
              </div>
              
              <div className="fila">
                <span>Tarifa por día:</span>
                <span>{formatearDinero(resultado.tarifaPorDia)}</span>
              </div>
              
              <div className="fila">
                <span>Días de estadía:</span>
                <span>{dias}</span>
              </div>
              
              <div className="fila separador">
                <span>Subtotal:</span>
                <strong>{formatearDinero(resultado.subtotal)}</strong>
              </div>
              
              <div className="fila">
                <span>IVA (19%):</span>
                <span>{formatearDinero(resultado.iva)}</span>
              </div>
              
              <div className="fila">
                <span>Total con IVA:</span>
                <strong>{formatearDinero(resultado.totalConIVA)}</strong>
              </div>
              
              <div className="fila descuento">
                <span>Descuento ({resultado.porcentajeDescuento}%):</span>
                <span>-{formatearDinero(resultado.descuento)}</span>
              </div>
              
              <div className="fila total">
                <span>PRECIO FINAL:</span>
                <strong>{formatearDinero(resultado.precioFinal)}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;