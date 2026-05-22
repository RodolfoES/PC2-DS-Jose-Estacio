import type { VehicleRow } from '../data/metrofloataMock';

export type VehicleState = 'Operativo' | 'En Taller' | 'Alerta';

export type VehicleProps = {
  plate: string;
  id: string;
  type: string;
  consortium: string;
  km: string;
  state: VehicleState;
  date: string;
};

export class Vehicle {
  public plate: string;
  public id: string;
  public type: string;
  public consortium: string;
  public km: string;
  public state: VehicleState;
  public date: string;

  constructor(
    plate: string,
    id: string,
    type: string,
    consortium: string,
    km: string,
    state: VehicleState,
    date: string,
  ) {
    this.plate = plate;
    this.id = id;
    this.type = type;
    this.consortium = consortium;
    this.km = km;
    this.state = state;
    this.date = date;
  }

  static fromRow(row: VehicleRow) {
    return new Vehicle(
      row.plate,
      row.id,
      row.type,
      row.consortium,
      row.km,
      row.state,
      row.date,
    );
  }

  clone(overrides: Partial<VehicleProps> = {}) {
    return new Vehicle(
      overrides.plate ?? this.plate,
      overrides.id ?? this.id,
      overrides.type ?? this.type,
      overrides.consortium ?? this.consortium,
      overrides.km ?? this.km,
      overrides.state ?? this.state,
      overrides.date ?? this.date,
    );
  }

  toRow(): VehicleRow {
    return {
      plate: this.plate,
      id: this.id,
      type: this.type,
      consortium: this.consortium,
      km: this.km,
      state: this.state,
      date: this.date,
    };
  }
}
