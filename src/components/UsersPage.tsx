import axios from "axios";
import { useEffect, useState } from "react"
import type { ReqResUserListResponse, User } from "../interfaces";


const loadUsers = async (): Promise<User[]> => {
  try {
    const { data } = await axios.get(
      "https://reqres.in/app/collections/usuarios/records",
      {
        headers: {
          "x-api-key": "dev_pub_4455a60cdbab4f470386c6df6ac8a3a4"
        }
      }
    );

    return data.data.map((item: any) => item.data);
  } catch (error) {
    console.error(error);
    return [];
  }
};


export const UsersPage = () => {

    const [users,setUsers] = useState<User[]>([]); 

    useEffect(() => {

    loadUsers().then(setUsers );

    },[]);



    return (
    <>
        <h3>Usuarios:</h3>
        <table>
            <thead>
                <tr>
                    <th>Avatar</th>
                    <th>Nombre</th>
                    <th>Email</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map( user => (
                
                <tr key= {user.id}>
                    <td><img style={{width:'50px'}} src= {user.avatar} alt="User Avatar"/></td>
                    <td>{user.first_name}{user.last_name}</td>
                    <td>{user.email}</td>
                </tr>
                    ))
                }
            </tbody>
        </table>
    </>
    )
}
