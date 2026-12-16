import type RestaurantRow from './restaurant_row';
export default interface OverviewData {
  restaurants: number;
  branches: number;
  orders: number;
  customers: number;
  waConnected: number;
  latestRestaurants: RestaurantRow[];
}
