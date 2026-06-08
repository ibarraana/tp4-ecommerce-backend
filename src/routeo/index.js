import { Router } from "express"
import { ProductoRouteo } from "./productoRuteo.js"
import { CategoriaRouteo } from "./categoriaRuteo.js"
import { ClienteRouteo } from "./clienteRuteo.js"
import { PedidoRouteo } from "./pedidoRuteo.js"
import { usuarioAdminRuteo } from "./usuarioAdminRuteo.js"

const ruteo = Router()

ruteo.use('/productos', ProductoRouteo)
ruteo.use('/categorias', CategoriaRouteo)
ruteo.use('/clientes', ClienteRouteo)
ruteo.use('/pedidos', PedidoRouteo)
ruteo.use('/usuarios', usuarioAdminRuteo)

export default ruteo