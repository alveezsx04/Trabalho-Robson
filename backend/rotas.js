import adminController from './src/controller/adminController.js'
import loginController from './src/controller/loginController.js'

export function adicionarRotas(api) {
    api.use(adminController);
    api.use(loginController);
}