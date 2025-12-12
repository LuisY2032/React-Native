interface Person{
    fullName: string;
    lastName: string;
    age: number;
    address: Address;
    isAlive?: boolean;
    }

interface Address{
    country: string;
    houseNo: number
}

export const ObjectLiterals = () => {


    const person: Person ={
        age: 23,
        fullName: "Luis",
        lastName: "Yumbo",
        address:{
            country: "Ecuador",
            houseNo: 1234
        }
    }

  return (
    <>
        <h3>Objectos Literales</h3>
        <pre>   
        {JSON.stringify( person, null, 2 )}
        </pre>
    </>
  )
}
