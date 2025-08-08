import express from 'express';
import conexion  from '../config/conexion.js';

const proveedor = express.Router();

proveedor.get("/proveedor/listarTodos", async (req, res) =>{

    try {
        
        let consulta = "select * from proveedor order by proveedor.primerApellido desc";

        let [resultado] = await conexion.query(consulta);

        res.send({
            status: 200,
            message: resultado
        })

    } catch (error) {
        res.send({
            status: 400,
            message: error.message
        })
    }

});

proveedor.get("/proveedor/listarPorApellido/:primerApellido", async (req, res) =>{

    try {

        const primerApellido = req.params.primerApellido;
        
        let consulta = "select * from proveedor where primerApellido = ? order by proveedor.primerApellido desc";

        let [resultado] = await conexion.query(consulta, [primerApellido]);

        res.send({
            status: 200,
            message: resultado
        })

    } catch (error) {
        res.send({
            status: 400,
            message: error.message
        })
    }

});

proveedor.post("/proveedor/agregarProveedor", async (req, res) => {

    try {

        let datos = {

            codigo: req.body.codigo,
            primerNombre: req.body.primerNombre,
            segundoNombre: req.body.segundoNombre,
            primerApellido: req.body.primerApellido,
            segundoApellido: req.body.segundoApellido,
            direccion: req.body.direccion,
            email: req.body.email,
            telefono: req.body.telefono,
            ciudad: req.body.ciudad,
            estado: req.body.estado

        }

        let consulta = "insert into proveedor set ?";

        let [resultado] = await conexion.query(consulta, [datos]);

        res.send({
            status: 200,
            message: resultado
        })
        
    } catch (error) {
        
        res.send({
            status: 400,
            message: error.message
        })

    }

});

proveedor.put("/proveedor/editarProveedor/:codigo", async (req, res) => {

    try {

        let codigo = req.params.codigo;

        let datos = {

            primerNombre: req.body.primerNombre,
            segundoNombre: req.body.segundoNombre,
            primerApellido: req.body.primerApellido,
            segundoApellido: req.body.segundoApellido,
            direccion: req.body.direccion,
            email: req.body.email,
            telefono: req.body.telefono,
            ciudad: req.body.ciudad,
            estado: req.body.estado

        }

        let consulta = "update proveedor set ? where codigo = ?";

        let [resultado] = await conexion.query(consulta, [datos, codigo]);

        res.send({
            status: 200,
            message: resultado
        })
        
    } catch (error) {
        
        res.send({
            status: 400,
            message: error.message
        })

    }

});

proveedor.delete("/proveedor/eliminarProveedor/:codigo", async (req, res) => {

    try {

        let codigo = req.params.codigo;

        let consulta = "delete from proveedor where codigo = ?";

        let [resultado] = await conexion.query(consulta, [codigo]);

        res.send({
            status: 200,
            message: resultado
        })
        
    } catch (error) {
        
        res.send({
            status: 400,
            message: error.message
        })

    }

});


export default proveedor;