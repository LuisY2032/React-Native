
export const BasicFunctions = () => {

    const addTwoNumber= (a:number,b:number):string => {
        return '${a +b}';
    }



  return (
    <>
        <h3>Funciones Basicas</h3>
        <span>El resultado de la suma: {addTwoNumber(2,8)} </span>
    </>
  )
}
