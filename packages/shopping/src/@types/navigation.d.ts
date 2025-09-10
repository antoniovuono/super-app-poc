export type RootStackParamList = {
  'Shopping.Home': undefined;
  ProductDetail: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
