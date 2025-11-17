export class infoTarea{

    constructor(public titulo:string,public descripcion:string){
        this.titulo=titulo;
        this.descripcion=descripcion;
    }

    getTitulo():string{
        return this.titulo;
    }
    getDescripcion():string{
        return this.descripcion;
    }
    setTitulo(titulo:string):void{
        this.titulo=titulo;
    }
    setDescripcion(descripcion:string):void{
        this.descripcion=descripcion;
    }
}