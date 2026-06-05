import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    plate_number: "",
    name: "",
    capacity: "",
    status: "Available"
  });
  console.log(form);

  const getVehicles = async () => {
    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/api/vehicles"
      );

      setVehicles(response.data);

    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

    useEffect(() => {
      getVehicles();
    }, []);

    return (
      <div className="container mt-4">

        <h2>Vehicle Management</h2>

        <form>
          <div className="mb-2">
            <label className="form-label">Plate Number</label>
            <input
              type="text"
              className="form-control"
              name="plate_number"
              value={form.plate_number}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="vehicle_name"
              value={form.vehicle_name}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Capacity</label>
            <input
              type="number"
              className="form-control"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              autoComplete="off"
            />
          </div>

          <div className="mb-2">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              name="status"
              value={form.status}
              onChange={handleChange}
              autoComplete="off"
            >
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            Add Vehicle
          </button>
        </form>
        <hr />
        <table className="table table-bordered table-striped">

          <thead>
            <tr>
              <th>ID</th>
              <th>Plate Number</th>
              <th>Name</th>
              <th>Capacity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {vehicles.map((vehicle) => (

              <tr key={vehicle.id}>
                <td>{vehicle.id}</td>
                <td>{vehicle.plate_number}</td>
                <td>{vehicle.name}</td>
                <td>{vehicle.capacity}</td>
                <td>{vehicle.status}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>
    );
  }


export default App;