import Lugar from '../models/lugar.js'
import Empresa from '../models/empresa.js'

export default class LugarController{

    constructor(caminhoBase='lugar/'){
        this.caminhoBase = caminhoBase

        this.openAdd = async(req, res)=>{
            const empresas = await Empresa.find({});
            res.render(caminhoBase + "add", {empresas: empresas})
        }
        this.add = async(req, res)=>{
            await Lugar.create({
                nome: req.body.nome,
                descricao: req.body.descricao,
                localizacao: req.body.localizacao,
                empresa: req.body.empresa
            });
            res.redirect('/'+caminhoBase + 'add');
        }
        this.list = async(req, res)=>{
            const resultado = await Lugar.find({}).populate('empresa');
            res.render(caminhoBase + 'lst', {Lugares:resultado})
        }
        this.find = async(req, res)=>{
            const filtro = req.body.filtro;
            const resultado = await 
            Lugar.find({ nome: { $regex: filtro,
                $options: "i" }})
            res.render(caminhoBase + 'lst', {Lugares:resultado})
        }

         this.openEdt = async(req, res)=>{
            //passar quem eu quero editar
            const id = req.params.id
            const lugar = await Lugar.findById(id) 
            res.render(caminhoBase + "edt", 
                {Lugar:lugar})
        }
        this.edt = async(req, res)=>{
            await Lugar.findByIdAndUpdate(req.params.id, req.body)
            res.redirect('/'+caminhoBase + 'lst');
            
            }
            this.del = async(req, res)=>{
            await Lugar.findByIdAndDelete(req.params.id)
            res.redirect('/'+caminhoBase + 'lst');
            
            }
           
        }
    }