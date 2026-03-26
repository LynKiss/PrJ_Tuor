import dotenv from "dotenv";
import { Sequelize } from "sequelize";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DATABASE_NAME || "",
  process.env.DATABASE_USERNAME || "",
  process.env.DATABASE_PASSWORD || "",
  {
    host: process.env.DATABASE_HOST || "localhost",
    dialect: "mysql",
  }
);

sequelize.authenticate().then(() => {
  console.log("Connection successfully.");
}).catch((error) => {
  console.error("Unable error: ", error);
});

export default sequelize;
