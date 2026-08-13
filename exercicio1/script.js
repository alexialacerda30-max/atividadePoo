class Funcionario {
#salario
  constructor (nome,salario,cargo){
this.nome = nome,
this.#salario = salario,
this.cargo = cargo 

  }

  apresentar(){
console.log(`Olá, meu nome é ${this.nome} e eu sou ${this.cargo}`)
  }

get salario(){

  return this.#salario
}


  calcularBonus(valor){
let bonus = this.#salario + valor
console.log(`o valor total do salário com o bônus é de ${bonus}`)

  }

  verSalario(){
    console.log(`o salário é de ${this.#salario}`)
  }

  aumentarSalario(valor){
this.#salario += valor
  }
}
class Desenvolvedor extends Funcionario{

  constructor (nome,salario,cargo,linguagem){
super(nome,salario,cargo)
this.linguagem = linguagem
  }
  calcularBonus(){
let bonus = (this.salario * 0.15) + this.salario
console.log(`o valor total do salário com o bônus é de ${bonus}`)}

}

class Designer extends Funcionario{

  constructor (nome,salario,cargo,ferramenta){
super(nome,salario,cargo)
this.ferramenta = ferramenta
  }
  calcularBonus(){

let bonus = (this.salario * 0.15) + this.salario
console.log(`o valor total do salário com o bônus é de ${bonus}`)
  }
}

let dev  = new Desenvolvedor("Alexia",8000,"Desenvolvedor junior","vs code")

let des = new Designer("Alexia",5000,"Designer","Figma")