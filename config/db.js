import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite",
   timezone: "+00:00", // ✅ Store timestamps in UTC
  define: {
   freezeTableName: true,
   timestamps: true,
   logging: false
},
});

export default sequelize;
