import { Vehicle } from '../models/Vehicle';
import { VehicleFactory } from '../factories/VehicleFactory';
import type { VehicleRow } from '../data/metrofloataMock';

export class FleetRegistry {
  private static instance: FleetRegistry | null = null;
  private vehicles: Vehicle[] = [];
  private initialized = false;

  private constructor() {}

  static getInstance() {
    if (!FleetRegistry.instance) {
      FleetRegistry.instance = new FleetRegistry();
    }
    return FleetRegistry.instance;
  }

  initialize(rows: VehicleRow[]) {
    if (this.initialized) return;
    this.vehicles = rows.map((row) =>
      VehicleFactory.getCreator(row.type).createVehicle(row),
    );
    this.initialized = true;
  }

  addVehicle(vehicle: Vehicle) {
    this.vehicles.push(vehicle);
  }

  cloneVehicle(plate: string, overrides: Partial<VehicleRow> = {}) {
    const source = this.vehicles.find((vehicle) => vehicle.plate === plate);
    if (!source) return null;

    const cloned = source.clone(overrides);
    this.addVehicle(cloned);
    return cloned;
  }

  getAllVehicleRows(): VehicleRow[] {
    return this.vehicles.map((vehicle) => vehicle.toRow());
  }

  searchVehicleRows(query: string): VehicleRow[] {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return this.getAllVehicleRows();

    return this.vehicles
      .filter((vehicle) => {
        return (
          vehicle.plate.toLowerCase().includes(normalized) ||
          vehicle.id.toLowerCase().includes(normalized) ||
          vehicle.type.toLowerCase().includes(normalized) ||
          vehicle.consortium.toLowerCase().includes(normalized) ||
          vehicle.state.toLowerCase().includes(normalized)
        );
      })
      .map((vehicle) => vehicle.toRow());
  }

  getTotals() {
    return {
      vehicleCount: this.vehicles.length,
      alerts: this.vehicles.filter((vehicle) => vehicle.state === 'Alerta').length,
      inWorkshop: this.vehicles.filter((vehicle) => vehicle.state === 'En Taller').length,
    };
  }
}
