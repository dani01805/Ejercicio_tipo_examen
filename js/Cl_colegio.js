export default class Cl_colegio{
  constructor(){
    this.cnClienteJulio = 0;
    this.cnCliente = 0;
    this.acMontoTotal = 0;
    this.montoCaja = 500; // monto en caja
  }
  procesarCliente(c){
    this.cnCliente++
    if(c.mes === "Julio"){
      this.cnClienteJulio++
    }
    this.acMontoTotal += c.montoTotal()
  }
  /* porcentaje de representantes que inscribieron en el mes de julio*/
  porcInsMesJulio(){ 
    return (this.cnClienteJulio/this.cnCliente)*100;
  }
  /* monto que quedo en caja*/
  montoFinalCaja(){
    return this.montoCaja +this.acMontoTotal
  }
}