/* eslint-disable prettier/prettier */
import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { DataSource, DataSourceOptions } from "typeorm";

export const ormConfig: TypeOrmModuleOptions = {
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "",
    database: "blog",
    entities: [__dirname + '/**/*.entity.{ts,js}'],
    migrationsTableName:'migrations',
    migrations:[__dirname + '/migrations/**/*{.js,.ts}'],
}

const AppDataSource = new DataSource(ormConfig as DataSourceOptions) 

export { AppDataSource }