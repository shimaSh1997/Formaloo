import { connectDatabase } from "./database";
import { DataSource, EntityTarget, ObjectLiteral, Repository } from "typeorm";

class mainDatabase {
  private static instance: mainDatabase;
  private dataSource: DataSource;

  private constructor() {
    // Private constructor to prevent direct instantiation
  }

  public static async getInstance(): Promise<mainDatabase> {
    if (!mainDatabase.instance) {
      mainDatabase.instance = new mainDatabase();
      await mainDatabase.instance.initialize();
    }
    return mainDatabase.instance;
  }
  private async initialize(): Promise<void> {
    this.dataSource = await connectDatabase();
  }

  public getRepository<T extends ObjectLiteral>(
    entity: EntityTarget<T>
  ): Repository<T> {
    if (!this.dataSource?.isInitialized) {
      throw new Error("DataSource not initialized. Call getInstance() first.");
    }
    return this.dataSource.getRepository(entity);
  }
}

export default mainDatabase;
