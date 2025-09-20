export default class Cl_cliente{
  constructor(cedula, nombre,mes,nivel){
    this.cedula = cedula;
    this.nombre= nombre;
    this.mes = mes;
    this.nivel = nivel;
  }
  set cedula(cedula){
    this._cedula = cedula
  }
  get cedula(){
    return this._cedula;
  }
    set nombre(nombre) {
    this._nombre= nombre;
  }
  get nombre() {
    return this._nombre;
  }
    set mes(mes) {
    this._mes= mes;
  }
  get mes() {
    return this._mes;
  } 
  set nivel(nivel) {
    this._nivel= nivel;
  }
  get nivel() {
    return this._nivel;
  }
  costo(){
    if(this.nivel === "Primaria"){
      return 50
    } else  {
      return 100
    }
  }
  descuento(){
    if(this.mes === "Julio"){
      return this.costo() * 0.2
    } else 
    return 0
  }
  materialIngel(){
    if(this.nivel === "Bachillerato"){
      return  20;
    } else return 0
  }
  montoTotal(){
    return this.costo()+ this.materialIngel()- this.descuento()
  }
}