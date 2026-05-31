/* eslint-disable prettier/prettier */

import { DataSource } from "typeorm";

export const MysqlDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "",
    database: "blog",
    entities: [__dirname + '/**/*.entity.{.ts, .js}'],
    synchronize: true, //Don't use on production
})