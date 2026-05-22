import { Vehicle, type VehicleProps } from '../models/Vehicle';

export abstract class VehicleCreator {
  abstract createVehicle(props: VehicleProps): Vehicle;
}

export class ArticulatedBusCreator extends VehicleCreator {
  createVehicle(props: VehicleProps) {
    return new Vehicle(
      props.plate,
      props.id,
      'Bus Articulado',
      props.consortium,
      props.km,
      props.state,
      props.date,
    );
  }
}

export class FeederBusCreator extends VehicleCreator {
  createVehicle(props: VehicleProps) {
    return new Vehicle(
      props.plate,
      props.id,
      'Alimentador',
      props.consortium,
      props.km,
      props.state,
      props.date,
    );
  }
}

export class GenericVehicleCreator extends VehicleCreator {
  createVehicle(props: VehicleProps) {
    return new Vehicle(
      props.plate,
      props.id,
      props.type,
      props.consortium,
      props.km,
      props.state,
      props.date,
    );
  }
}

export class VehicleFactory {
  static getCreator(type: string): VehicleCreator {
    switch (type) {
      case 'Bus Articulado':
        return new ArticulatedBusCreator();
      case 'Alimentador':
        return new FeederBusCreator();
      default:
        return new GenericVehicleCreator();
    }
  }
}
