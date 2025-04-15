import { dataSource } from './data-source';
export const connectDatabase = async () => dataSource.initialize();
