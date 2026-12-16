import type RestaurantRow from './restaurant_row';
export default interface RestaurantList {
  rows: RestaurantRow[];
  count: number;
  page: number;
  pageSize: number;
}
