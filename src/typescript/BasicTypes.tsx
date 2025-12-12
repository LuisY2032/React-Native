

export const BasicTypes = () => {

    const name: string = 'Luis';
    const age: number =23;
    const isActive: boolean = true;
    
    const powers: string[]= ['React', 'Angular', 'Vue','React Native','Qwik'];




  return (
    <>
        <h3>Tipos Basicos</h3>
        {name} {age} { isActive ? 'Activo' : 'Inactivo' }
        <br/>
        {powers.join(', ')}
    </>
    
  )
}
