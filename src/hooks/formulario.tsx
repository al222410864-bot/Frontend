import React, { useState, useEffect } from 'react';

export default function VeiculoCRUD() {
  const [veiculos, setVeiculos] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre_propietario: '', telefono: '', correo: '', marca: '',
    modelo: '', anio: '', color: '', numero_serie: '',
    placa: '', tipo_combustible: '', transmision: '', fecha_compra: '', uso_vehiculo: ''
  });

  // Función para LEER (Query)
  const fetchVeiculos = async () => {
    try {
      const response = await fetch('http://localhost:3000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `
            query {
              veiculos {
                id_veiculo nombre_propietario marca modelo anio placa
              }
            }
          `
        })
      });
      const result = await response.json();
      if (result.data) setVeiculos(result.data.veiculos);
    } catch (error) {
      console.error("Error al cargar:", error);
    }
  };

  // Cargar datos al iniciar
  useEffect(() => {
    fetchVeiculos();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Función para CREAR (Mutación)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:3000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `
            mutation CreateVeiculo($input: CreateVeiculoInput!) {
              createVeiculo(input: $input) {
                id_veiculo
              }
            }
          `,
          variables: {
            input: {
              ...formData,
              anio: parseInt(formData.anio, 10), // ¡La trampa del número!
            }
          }
        })
      });

      const result = await response.json();
      
      if (result.errors) {
        alert("Error del backend: " + result.errors[0].message);
      } else {
        alert('¡Veiculo registrado con éxito!');
        fetchVeiculos(); // Recargamos la tabla
        // Limpiar formulario (opcional)
      }
    } catch (err) {
      alert('Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    input: { padding: '8px', margin: '5px', width: '45%' },
    button: { padding: '10px 20px', background: 'black', color: 'white', marginTop: '10px', cursor: 'pointer' },
    table: { width: '100%', marginTop: '20px', borderCollapse: 'collapse' as 'collapse' },
    th: { background: '#eee', padding: '10px', border: '1px solid #ccc' },
    td: { padding: '10px', border: '1px solid #ccc', textAlign: 'center' as 'center' }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2>Registro de Nuevo Veiculo</h2>
      
      <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '20px', background: '#f9f9f9' }}>
        <input name="nombre_propietario" placeholder="Propietario" required onChange={handleChange} style={styles.input} />
        <input name="telefono" type="tel" placeholder="Teléfono" required onChange={handleChange} style={styles.input} />
        <input name="correo" type="email" placeholder="Correo" required onChange={handleChange} style={styles.input} />
        <input name="marca" placeholder="Marca" required onChange={handleChange} style={styles.input} />
        <input name="modelo" placeholder="Modelo" required onChange={handleChange} style={styles.input} />
        <input name="anio" type="number" placeholder="Año" required onChange={handleChange} style={styles.input} />
        <input name="color" placeholder="Color" required onChange={handleChange} style={styles.input} />
        <input name="numero_serie" placeholder="No. Serie" required onChange={handleChange} style={styles.input} />
        <input name="placa" placeholder="Placa" required onChange={handleChange} style={styles.input} />
        <input name="tipo_combustible" placeholder="Combustible" required onChange={handleChange} style={styles.input} />
        <input name="transmision" placeholder="Transmisión" required onChange={handleChange} style={styles.input} />
        <input name="fecha_compra" type="date" required onChange={handleChange} style={styles.input} />
        <input name="uso_vehiculo" placeholder="Uso del Vehículo" required onChange={handleChange} style={{...styles.input, width: '92%'}} />

        <br/>
        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Guardando...' : 'Registrar Veiculo'}
        </button>
      </form>

      <h3>Veiculos Registrados</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>
            <th style={styles.th}>Propietario</th>
            <th style={styles.th}>Marca</th>
            <th style={styles.th}>Modelo</th>
            <th style={styles.th}>Año</th>
            <th style={styles.th}>Placa</th>
          </tr>
        </thead>
        <tbody>
          {veiculos.map(v => (
            <tr key={v.id_veiculo}>
              <td style={styles.td}>{v.id_veiculo}</td>
              <td style={styles.td}>{v.nombre_propietario}</td>
              <td style={styles.td}>{v.marca}</td>
              <td style={styles.td}>{v.modelo}</td>
              <td style={styles.td}>{v.anio}</td>
              <td style={styles.td}>{v.placa}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}