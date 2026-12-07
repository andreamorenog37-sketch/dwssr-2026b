import cookieParser from "cookie-parser";
import morgan from "morgan";

// Importamos la función para agregar rutas a la aplicación
import { addRoutes } from "#routes/index.js";

// Importando el configurador de Handlebars para Express
import { configureHandlebars } from "./lib/handlebars.js";
// Importando la configuracion de Winston para el logger

// También servimos public para otros assets estáticos (imágenes, etc.)
app.use(express.static(path.join(__dirname, "..", "public")));

// Agregamos las rutas utilizando la función addRoutes
addRoutes(app);

// catch 404 and forward to error handler
app.use((req, res, next) => {