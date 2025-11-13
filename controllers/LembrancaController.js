import Lembranca from '../models/lembranca.js'

export default class LembrancaController{

    constructor(caminhoBase='lembranca/'){
        this.caminhoBase = caminhoBase

        this.openAdd = async(req, res)=>{
            res.render(caminhoBase + "add")
        }
        this.add = async(req, res)=>{
            await Lembranca.create({
                titulo: req.body.titulo,
                data: req.body.data,
                relato: req.body.relato,
                estrelas: req.body.estrelas
            });
            res.redirect('/'+caminhoBase + 'add');
        }
        this.list = async(req, res)=>{
            const resultado = await Lembranca.find({})
            res.render(caminhoBase + 'lst', {lembrancas:resultado})
        }
        this.find = async(req, res)=>{
            const filtro = req.body.filtro;
            const resultado = await 
            Lembranca.find({ nome: { $regex: filtro,
                $options: "i" }})
            res.render(caminhoBase + 'lst', {Lembranca:resultado})
        }
        this.openEdt = async(req, res)=>{
            //passar quem eu quero editar
            const id = req.params.id
            const lembranca = await Lembranca.findById(id)
            res.render(caminhoBase + "edt", 
                {Lembranca:lembranca})
        }
        this.edt = async(req, res)=>{
            await Lembranca.findByIdAndUpdate(req.params.id, req.body)
            res.redirect('/'+caminhoBase + 'lst');
            
            }
        this.del = async(req, res)=>{
            await Lembranca.findByIdAndDelete(req.params.id)
            res.redirect('/'+caminhoBase + 'lst');
            
        }
    }
}
